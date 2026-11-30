import { type HTMLAttributes, type ReactNode } from 'react';
import { OptimizedParagraph } from './optimized-paragraph.js';
import { walkRichInlineLineRanges, type PreparedRichInline, type RichInlineItem, type RichInlineBox } from '@chenglou/pretext/rich-inline';

export type TextLayout = 'balanced' | 'natural' | 'optimized';
type Item = RichInlineItem | RichInlineBox;

/** Reuse one prepared paragraph for every candidate width. No canvas work here. */
export function balanceInlineWidth(prepared: PreparedRichInline, available: number): { width: number; lines: number } {
  if (!Number.isFinite(available) || available <= 0) return { width: 0, lines: 0 };
  const widths = (width: number) => {
    const result: number[] = [];
    walkRichInlineLineRanges(prepared, width, line => result.push(line.width));
    return result;
  };
  const original = widths(available);
  // Long articles retain their reading measure. Balance short prose, never add a line.
  if (original.length < 2 || original.length > 12) return { width: available, lines: original.length };
  const score = (values: number[]) => {
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    return values.reduce((sum, value) => sum + (value - mean) ** 2, 0);
  };
  let bestWidth = available, bestScore = score(original);
  // Locate the tightest same-line-count measure before exploring its breakpoints.
  // All candidate work reuses Pretext's prepared measurements.
  let low=available*.85, high=available;
  for(let step=0;step<12&&high-low>.25;step++) {
    const middle=(low+high)/2;
    if(widths(middle).length>original.length)low=middle;else high=middle;
  }
  const minimum=Math.min(available,Math.ceil(high));
  const candidates=new Set<number>([available,minimum]);
  for(let step=1;step<=32;step++)candidates.add(Math.ceil(minimum+(available-minimum)*step/32));
  for(const candidate of candidates) {
    const lines=widths(candidate);
    if(lines.length!==original.length)continue;
    const candidateScore=score(lines);
    // Equal breaks can still shed empty space; keep a one-pixel rounding cushion.
    const tight=Math.min(candidate,Math.max(minimum,Math.ceil(Math.max(...lines))+1));
    const tightLines=widths(tight);
    const width=tightLines.length===original.length&&score(tightLines)<=candidateScore+.5?tight:candidate;
    if(candidateScore<bestScore-.5||(Math.abs(candidateScore-bestScore)<=.5&&width<bestWidth)) {
      bestScore=candidateScore;bestWidth=width;
    }
  }
  return { width: bestWidth, lines: original.length };
}

export function collectItems(root: HTMLElement): Item[] | null {
  const items: Item[] = [];
  let supported = true;
  const visit = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.textContent) return;
      const style = getComputedStyle(node.parentElement!);
      items.push({ text: node.textContent, font: `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`, letterSpacing: Number.parseFloat(style.letterSpacing) || 0 });
      return;
    }
    if (!(node instanceof Element)) return;
    const style = getComputedStyle(node);
    if (style.display === 'none' || node.matches('dialog, .tasty-sr-only, .tasty-visually-hidden, .tasty-media-sr') || style.position === 'absolute' || style.position === 'fixed') return;
    // Preserve native wrapping for explicit breaks, bidi, transformed text and unusual CSS.
    if (node.tagName === 'BR' || style.direction !== 'ltr' || style.textTransform !== 'none' || !['normal', 'nowrap'].includes(style.whiteSpace)) { supported = false; return; }
    const atomic = node.matches('svg, img, input, video, audio') || ['inline-block', 'inline-flex', 'inline-grid'].includes(style.display);
    if (atomic) {
      const rect = node.getBoundingClientRect();
      items.push({ width: Math.max(0, Math.ceil((rect.width + (parseFloat(style.marginLeft) || 0) + (parseFloat(style.marginRight) || 0)) * 4) / 4) });
      return;
    }
    // Include inline chrome (badge padding, media padding and borders), not just glyphs.
    const before=(parseFloat(style.paddingLeft)||0)+(parseFloat(style.borderLeftWidth)||0)+(parseFloat(style.marginLeft)||0);
    const after=(parseFloat(style.paddingRight)||0)+(parseFloat(style.borderRightWidth)||0)+(parseFloat(style.marginRight)||0);
    if(style.whiteSpace==='nowrap'&&[...node.childNodes].every(child=>child.nodeType===Node.TEXT_NODE)) {
      items.push({text:node.textContent||'',font:`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,letterSpacing:parseFloat(style.letterSpacing)||0,break:'never',extraWidth:before+after});
      return;
    }
    if(before)items.push({width:Math.max(0,before)});
    node.childNodes.forEach(visit);
    if(after)items.push({width:Math.max(0,after)});
  };
  root.childNodes.forEach(visit);
  return supported ? items : null;
}

/** Natural mode keeps browser wrapping; measured modes use Pretext's fragments. */
export function BalancedParagraph({ children, mode = 'balanced', ...attributes }: { children: ReactNode; mode?: TextLayout } & HTMLAttributes<HTMLParagraphElement>) {
  if (mode !== 'natural') return <OptimizedParagraph {...attributes} mode={mode}>{children}</OptimizedParagraph>;
  return <p {...attributes} data-layout="natural"><span className="tasty-paragraph-content" style={{ display: 'block', overflowWrap: 'break-word' }}>{children}</span></p>;
}
