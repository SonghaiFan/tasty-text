import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {StockPrice,stockBands,stockSparkline,stockTimeLabel} from '../src/tasty/stock-price';

describe('StockPrice',()=>{
 it('uses an explicit previous close instead of the first sample',()=>{
  const html=renderToStaticMarkup(<StockPrice symbol="TEST" prices={[100,110]} baseline={125}/>);
  expect(html).toContain('-12.00%');expect(html).toContain('$110.00');
  expect(html).toContain('Inspect TEST price history');expect(html).toContain('role="group"');
 });
 it('folds gains upward and losses downward into four bands each',()=>{
  const paths=stockBands([100,110,90],100,'normal',10);
  expect(paths).toHaveLength(8);
  expect(paths[0].d).toBe('M0,24 L0,24 L60,0 L120,24 L120,24 Z');
  expect(paths[4].d).toBe('M0,0 L0,0 L60,0 L120,24 L120,0 Z');
 });
 it('handles flat histories and a single observation without invalid SVG',()=>{
  for(const prices of [[100,100],[100]]){
   const html=renderToStaticMarkup(<StockPrice symbol="TEST" prices={prices}/>);
   expect(html).toContain('0.00%');expect(html).not.toMatch(/NaN|Infinity/);
  }
 });
 it('rejects misleading invalid data and mismatched labels',()=>{
  for(const prices of [[],[0],[NaN],[Infinity],[-1]])expect(()=>renderToStaticMarkup(<StockPrice symbol="TEST" prices={prices}/>)).toThrow();
  expect(()=>renderToStaticMarkup(<StockPrice symbol="TEST" prices={[100,101]} labels={['Monday']}/>)).toThrow(/labels/);
 });
});

it('sizes only the chart strip with CSS lengths or pixel numbers',()=>{
 for(const [width,expected] of [['8em','8em'],[120,'120px']] as const){
  const html=renderToStaticMarkup(<StockPrice symbol="TEST" prices={[100,110]} width={width}/>);
  expect(html).toContain(`class="tasty-stock-chart" style="width:${expected}"`);
  expect(html).toContain('$110.00');
 }
});

it('keeps the reference line in view for positive, negative and flat series',()=>{
 expect(stockSparkline([110,120],100).referenceY).toBe(22);
 expect(stockSparkline([80,90],100).referenceY).toBe(2);
 expect(stockSparkline([100,100],100)).toEqual({referenceY:12,points:'0,12 120,12',lastY:12});
 expect(stockSparkline([100],100).points).toBe('60,12');
});
it('switches idioms without changing the price or calculated return',()=>{
 const spark=renderToStaticMarkup(<StockPrice symbol="TEST" prices={[100,110]} baseline={105} idiom="sparkline"/>);
 const horizon=renderToStaticMarkup(<StockPrice symbol="TEST" prices={[100,110]} baseline={105} idiom="horizon"/>);
 for(const html of [spark,horizon]){expect(html).toContain('$110.00');expect(html).toContain('+4.76%');}
 expect(spark).toContain('<polyline');expect(spark).toContain('stroke-dasharray="3 3"');expect(spark).not.toContain('<path');
 expect(horizon).toContain('<path');expect(horizon).not.toContain('<polyline');
});

it('formats provider timestamps with a clear timezone and preserves custom labels',()=>{
 expect(stockTimeLabel('2026-10-27T16:30:00.000Z')).toBe('27 Oct 2026 · 16:30 UTC');
 expect(stockTimeLabel('2026-10-27')).toBe('27 Oct 2026');
 expect(stockTimeLabel('Monday')).toBe('Monday');
});
