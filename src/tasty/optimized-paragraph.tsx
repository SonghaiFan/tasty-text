import {
  Children, Fragment, cloneElement, isValidElement, useEffect, useMemo, useRef, useState,
  type HTMLAttributes, type ReactElement, type ReactNode,
} from 'react';
import { clearCache } from '@chenglou/pretext';
import {
  prepareRichInline, walkRichInlineLineRanges, materializeRichInlineLineRange,
  type PreparedRichInline, type RichInlineItem, type RichInlineBox,
} from '@chenglou/pretext/rich-inline';
import { balanceInlineWidth } from './layout.js';

type Run = { key: string; node: ReactNode; text?: string };
type InlineTree = { key: string; element: ReactElement<{children?: ReactNode}>; children: InlineTree[] } | { run: number };
type FragmentPlan = { text: string; gap: number; newLine: boolean };
type Plan = { runs: Run[]; fragments: FragmentPlan[][]; lines: number; width: number };
const textTags = new Set(['span', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'mark', 'code', 'a', 'small', 'sub', 'sup']);

/** Transparent wrappers retain their original nesting, keys, IDs and event handlers. */
function collectRuns(children: ReactNode) {
  const runs: Run[] = [];
  function visit(children: ReactNode, prefix: string): InlineTree[] {
    return Children.toArray(children).map((node, index) => {
      const key = `${prefix}/${isValidElement(node) ? node.key ?? index : index}`;
      if (isValidElement<{ children?: ReactNode; value?: {component: string} }>(node)) {
        const transparent = node.type === Fragment || (typeof node.type === 'string' && textTags.has(node.type)) ||
          (typeof node.type === 'function' && 'displayName' in node.type &&
            (node.type.displayName === 'TastyText' || (node.type.displayName === 'TastyEnrichment' && node.props.value?.component === 'Text')));
        if (transparent) return { key, element: node, children: visit(node.props.children, key) };
      }
      const run = runs.length;
      runs.push({ key, node, text: typeof node === 'string' || typeof node === 'number' ? String(node) : undefined });
      return { run };
    });
  }
  const tree = visit(children, 'run');
  return { runs, tree };
}

/** Materialize Pretext's own fragments, keeping every atom in its original React slot. */
export function richInlineFragments(prepared: PreparedRichInline, width: number, count: number) {
  const fragments: FragmentPlan[][] = Array.from({ length: count }, () => []);
  const lines = walkRichInlineLineRanges(prepared, width, range => {
    const line = materializeRichInlineLineRange(prepared, range);
    line.fragments.forEach((fragment, index) => {
      fragments[fragment.itemIndex].push({
        text: index === line.fragments.length - 1 ? fragment.text.replace(/[ \t\r\n\f]+$/, '') : fragment.text,
        gap: fragment.gapBefore,
        newLine: index === 0,
      });
    });
  });
  const first = fragments.find(parts => parts.length)?.[0];
  if (first) first.newLine = false;
  return { fragments, lines };
}

export function OptimizedParagraph({ children, className, mode = 'optimized', ...attributes }: {
  children: ReactNode; mode?: 'balanced' | 'optimized';
} & HTMLAttributes<HTMLParagraphElement>) {
  const { runs, tree } = useMemo(() => collectRuns(children), [children]);
  const root = useRef<HTMLParagraphElement>(null);
  const [plan, setPlan] = useState<Plan | null>(null);
  const current = plan?.runs === runs ? plan : null;

  useEffect(() => {
    const paragraph = root.current;
    if (!paragraph) return;
    let frame = 0, disposed = false, signature = '';
    let prepared: PreparedRichInline | undefined;
    const reset = () => setPlan(previous => previous === null ? previous : null);
    const update = () => {
      frame = 0;
      if (disposed) return;
      try {
        const style = getComputedStyle(paragraph);
        const available = paragraph.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
        if (available <= 0 || style.writingMode !== 'horizontal-tb' || style.textTransform !== 'none' ||
          !['normal', 'nowrap'].includes(style.whiteSpace) || (parseFloat(style.textIndent) || 0) !== 0 ||
          paragraph.querySelector('br:not([data-layout-break])')) { reset(); return; }
        const elements = [...paragraph.querySelectorAll<HTMLElement>('[data-rich-run]')];
        const items: (RichInlineItem | RichInlineBox)[] = elements.map((element, index) => {
          const run = runs[index];
          if (run.text === undefined) {
            const atom = element.querySelector<HTMLElement>('[data-rich-atom]')!;
            const previous = atom.getAttribute('style');
            Object.assign(atom.style, { display: 'inline-block', width: 'max-content', maxWidth: 'none', whiteSpace: 'nowrap' });
            const width = atom.getBoundingClientRect().width;
            if (previous === null) atom.removeAttribute('style');
            else atom.setAttribute('style', previous);
            return { width };
          }
          const text = element.querySelector<HTMLElement>('[data-rich-text]')!;
          const font = getComputedStyle(text);
          let extraWidth = 0, unbreakable = false;
          for (let wrapper = element.parentElement; wrapper && wrapper !== paragraph; wrapper = wrapper.parentElement) {
            const computed = getComputedStyle(wrapper);
            if (computed.textTransform !== 'none' || !['normal', 'nowrap'].includes(computed.whiteSpace) ||
              !['inline', 'contents'].includes(computed.display)) throw new Error('Unsupported inline style');
            unbreakable ||= computed.whiteSpace === 'nowrap';
            extraWidth += ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth', 'marginLeft', 'marginRight']
              .reduce((sum, property) => sum + (parseFloat(computed[property as keyof CSSStyleDeclaration] as string) || 0), 0);
          }
          return {
            text: run.text,
            font: `${font.fontStyle} ${font.fontWeight} ${font.fontSize} ${font.fontFamily}`,
            letterSpacing: parseFloat(font.letterSpacing) || 0,
            extraWidth,
            break: unbreakable ? 'never' : 'normal',
          };
        });
        if (!items.length || items.some(item => 'width' in item && item.width! > available)) { reset(); return; }
        const nextSignature = JSON.stringify(items);
        if (signature !== nextSignature || !prepared) {
          prepared = prepareRichInline(items);
          signature = nextSignature;
        }
        const width = mode === 'balanced' ? balanceInlineWidth(prepared, available).width : available;
        const result = richInlineFragments(prepared, width, runs.length);
        setPlan(previous => previous?.runs === runs && previous.width === width &&
          JSON.stringify(previous.fragments) === JSON.stringify(result.fragments)
          ? previous : { runs, width, ...result });
      } catch { reset(); }
    };
    const schedule = () => { if (!disposed && !frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(paragraph);
    paragraph.querySelectorAll('[data-rich-atom]').forEach(atom => observer.observe(atom));
    const mutation = new MutationObserver(records => {
      if (records.some(record => !(record.type === 'attributes' && record.attributeName === 'style' &&
        record.target instanceof Element && record.target.hasAttribute('data-rich-atom')))) schedule();
    });
    mutation.observe(paragraph, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    const fontsChanged = () => { clearCache(); signature = ''; schedule(); };
    const fontScope = new MutationObserver(fontsChanged);
    for (let parent = paragraph.parentElement; parent; parent = parent.parentElement) {
      fontScope.observe(parent, { attributes: true, attributeFilter: ['class', 'style'] });
    }
    document.fonts?.addEventListener('loadingdone', fontsChanged);
    void document.fonts?.ready.then(() => { if (!disposed) fontsChanged(); });
    schedule();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect(); mutation.disconnect(); fontScope.disconnect();
      document.fonts?.removeEventListener('loadingdone', fontsChanged);
    };
  }, [runs, mode]);

  const gap = (part: FragmentPlan) => part.gap > 0
    ? <span className="tasty-layout-gap" style={{ width: part.gap }}>{' '}</span> : null;
  const renderTree = (nodes: InlineTree[]): ReactNode => nodes.map(branch => {
    if ('element' in branch) return cloneElement(branch.element, { key: branch.key }, renderTree(branch.children));
    const run = runs[branch.run];
    const parts = current?.fragments[branch.run];
    return <span key={run.key} data-rich-run="">
      {run.text === undefined ? <>
        {parts?.[0]?.newLine && <br data-layout-break="true"/>}
        {parts?.[0] && gap(parts[0])}
        <span data-rich-atom="" className="tasty-rich-atom">{run.node}</span>
      </> : <span data-rich-text="">{parts ? parts.map((part, fragmentIndex) =>
        <Fragment key={fragmentIndex}>
          {part.newLine && <br data-layout-break="true"/>}{gap(part)}{part.text}
        </Fragment>) : run.text}</span>}
    </span>;
  });
  return <p {...attributes} ref={root} data-layout={mode}
    data-layout-engine={current ? 'pretext-rich-inline' : undefined} data-layout-lines={current?.lines}
    className={['tasty-rich-paragraph', current ? 'tasty-rich-laid-out' : '', className].filter(Boolean).join(' ')}>
    {renderTree(tree)}
  </p>;
}
