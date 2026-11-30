import {describe,it,expect} from 'vitest';
import {barChartGeometry} from '../src/tasty/components';
import {inlineSeries} from '../src/tasty/inline-series';
import {mdxHtml} from './helpers';
const series=(values:string)=>inlineSeries({values},'activity','BarChart',500);
const chart=(values:string,props='')=>mdxHtml(`The <Bar values="${values}" ${props}>activity</Bar> varies.`);
describe('fixed-width stacked bars',()=>{
 it('grows total width without shrinking individual bars',()=>{
  for(const count of [1,3,20]){const g=barChartGeometry(series(Array(count).fill(3).join(',')));expect(g.width).toBe(count*4+(count-1));expect(g.bars.every(b=>b.width===4)).toBe(true);expect(g.bars.map(b=>b.x)).toEqual(Array.from({length:count},(_,i)=>i*5));}
 });
 it('keeps signed stacks independent and describes every segment',async()=>{
  const s=series('3:-2,4:-1,null,2:3,0:0'),g=barChartGeometry(s,6,2);
  expect(s.stacks).toEqual([[3,-2],[4,-1],[null],[2,3],[0,0]]);expect(s.domain).toEqual([-2,5]);
  expect(g.width).toBe(38);expect(g.bars.filter(b=>b.index===2)).toEqual([]);
  const first=g.bars.filter(b=>b.index===0);expect(first[0].y+first[0].height).toBeCloseTo(g.baseline);expect(first[1].y).toBe(g.baseline);
  const both=g.bars.filter(b=>b.index===3);expect(both[1].y+both[1].height).toBeCloseTo(both[0].y);
  const html=await chart('3:-2,4:-1,null,2:3,0:0');expect(html).toContain('Segment 2: -2');expect(html).toContain('Segment 1: missing');expect(html).not.toContain('<title');expect(html).toContain('width:24px');
 });
 it('preserves null positions within unequal stacks',()=>{const s=series('1:null:2,4,0:0');expect(s.stacks?.[0]).toEqual([1,null,2]);expect(barChartGeometry(s).bars.filter(b=>b.index===0).map(b=>b.segment)).toEqual([0,2]);});
 it.each(['1:',':2','1::2','1:NaN','1:Infinity','1e308:1e308'])('rejects invalid stacks %s',async v=>{await expect(chart(v)).rejects.toThrow();});
 it.each(['barWidth={0}','barWidth={1.5}','barSpacing={-1}','barSpacing={17}','barWidth="4"','domain="0,3"'])('rejects invalid sizing/domain %s',async props=>{await expect(chart('2:3,1:1',props)).rejects.toThrow();});
 it('caps stack segments, not only bars',()=>expect(()=>inlineSeries({values:'1:2,3:4'},'x','BarChart',3)).toThrow('segment limit'));
 it('does not change the colon grammar of other chart types',async()=>{await expect(mdxHtml('The <Line values="1:2,3:4">data</Line>.')).rejects.toThrow();});
});
