import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { prepareRichInline, walkRichInlineLineRanges, materializeRichInlineLineRange } from '@chenglou/pretext/rich-inline';
import { OptimizedParagraph, richInlineFragments } from '../src/tasty/optimized-paragraph';

describe('Pretext rich-inline fragment rendering', () => {
  it('uses the same line boundaries as the Pretext materialized ranges', () => {
    const prepared = prepareRichInline([30, 80, 25, 55, 42].map(width => ({ width })));
    for (const width of [90, 130, 260]) {
      const expected: number[] = [];
      walkRichInlineLineRanges(prepared, width, range => {
        expected.push(materializeRichInlineLineRange(prepared, range).fragments[0].itemIndex);
      });
      const result = richInlineFragments(prepared, width, 5);
      const actual = result.fragments.flatMap((parts, index) => parts.some(part => part.newLine) ? [index] : []);
      expect(actual).toEqual(expected.slice(1));
      expect(result.lines).toBe(expected.length);
      expect(result.fragments.every(parts => parts.length === 1)).toBe(true);
    }
  });

  it('reuses prepared measurements for narrow and wide layouts', () => {
    const prepared = prepareRichInline([{width: 50}, {width: 70}, {width: 40}]);
    expect(richInlineFragments(prepared, 80, 3).lines).toBe(3);
    expect(richInlineFragments(prepared, 200, 3).lines).toBe(1);
    expect(richInlineFragments(prepared, 80, 3).lines).toBe(3);
  });

  it('retains one nested link, its ID and its semantic children', () => {
    const html = renderToStaticMarkup(<OptimizedParagraph>
      Read <a id="source" href="https://example.com">the <strong>original</strong> source</a>.
    </OptimizedParagraph>);
    expect(html.match(/id="source"/g)).toHaveLength(1);
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('<strong>');
    expect(html.replace(/<[^>]*>/g, '')).toBe('Read the original source.');
    expect(html).not.toContain('data-layout-engine');
  });

  it('keeps arbitrary stateful components as whole React objects', () => {
    function Control() { return <button>Open details</button>; }
    const html = renderToStaticMarkup(<OptimizedParagraph>Before <Control/> after.</OptimizedParagraph>);
    expect(html.match(/data-rich-atom/g)).toHaveLength(1);
    expect(html).toContain('<button>Open details</button>');
  });
});
