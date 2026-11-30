import {describe,it,expect} from 'vitest';
import {regionAt,areaPaths,spotIndices} from '../src/tasty/sparkline-adapter';
import {mdxHtml,text} from './helpers';

describe('source-adapted microcharts',()=>{
 it('maps midpoint regions, including null slots, without off-by-one boundaries',()=>{
  expect(regionAt(0,72,5)).toBe(0);expect(regionAt(72,72,5)).toBe(4);
  expect(regionAt(10.49,72,5)).toBe(0);expect(regionAt(10.5,72,5)).toBe(1);
  expect(regionAt(36,72,5)).toBe(2);expect(regionAt(-1,72,5)).toBeNull();
  expect(regionAt(NaN,72,5)).toBeNull();expect(regionAt(1,72,0)).toBeNull();
  expect(regionAt(36,72,1)).toBe(0);
 });
 it('uses bar slots and preserves zero and missing positions',()=>{
  expect(regionAt(2,72,4,true)).toBe(0);expect(regionAt(19,72,4,true)).toBe(1);
  expect(regionAt(36,72,4,true)).toBe(2);expect(regionAt(72,72,4,true)).toBe(3);
 });
 it('never fills across gaps or invents area for isolated observations',()=>{
  expect(areaPaths([{index:0,x:2,y:5},{index:1,x:12,y:8},{index:3,x:32,y:4},{index:5,x:52,y:6},{index:6,x:62,y:2}],18)).toEqual(['M2,18 L2,5 L12,8 L12,18 Z','M52,18 L52,6 L62,2 L62,18 Z']);
 });
 it('marks finite extrema and the last observation without duplicating spots',()=>{
  expect(spotIndices([null,4,1,9,null],'extrema')).toEqual([2,3]);
  expect(spotIndices([4,null,7,null],'last')).toEqual([2]);
  expect(spotIndices([null,null],'extrema')).toEqual([]);
  expect(spotIndices([4,4],'none')).toEqual([]);
 });
 it('renders styles without changing prose',async()=>{
  const html=await mdxHtml('<Line values={[3,7,null,4,8,5,9]} fill="soft" spots="extrema">activity</Line> and <Bar values={[4,-3,null,0,6]} negativeColor="red">change</Bar>.');
  expect(text(html)).toContain('activity');expect(html).toContain('<linearGradient');expect(html).toContain('tasty-color-red');expect(html).toContain('missing');
 });
 it.each(['fill="solid"','spots="everything"','fill={true}'])('rejects unsupported line styling: %s',async props=>{
  await expect(mdxHtml(`A <Line values={[1,2]} ${props}>x</Line>.`)).rejects.toThrow();
 });
 it('rejects arbitrary negative color CSS',async()=>{await expect(mdxHtml('A <Bar values={[1,-2]} negativeColor="url(x)">x</Bar>.')).rejects.toThrow('negative');});
});
