import {describe,it,expect} from 'vitest';
import {prepareRichInline,walkRichInlineLineRanges} from '@chenglou/pretext/rich-inline';
import {balanceInlineWidth} from '../src/tasty/layout';
import {mdxHtml} from './helpers';
const lines=(prepared:ReturnType<typeof prepareRichInline>,width:number)=>{const result:number[]=[];walkRichInlineLineRanges(prepared,width,line=>result.push(line.width));return result;};
const variance=(values:number[])=>{const mean=values.reduce((a,b)=>a+b,0)/values.length;return values.reduce((sum,value)=>sum+(value-mean)**2,0);};
describe('Pretext paragraph balancing',()=>{
 it('balances genuine rich-inline atoms while retaining line count and bounded measure',()=>{
  const prepared=prepareRichInline([60,40,50,30,30].map(width=>({width})));
  const original=lines(prepared,150);const result=balanceInlineWidth(prepared,150);
  expect(result.width).toBeLessThan(150);expect(result.width).toBeGreaterThanOrEqual(150*.85);
  const balanced=lines(prepared,result.width);
  expect(balanced.length).toBe(original.length);expect(result.lines).toBe(original.length);
  expect(variance(balanced)).toBeLessThan(variance(original));
 });
 it('keeps mixed atom layouts within their original line budget across narrow widths',()=>{
  const prepared=prepareRichInline([28,64,12,90,35,44,68,22,51,36].map(width=>({width})));
  for(let width=120;width<=480;width+=13){
    const original=lines(prepared,width),result=balanceInlineWidth(prepared,width),actual=lines(prepared,result.width);
    expect(result.width).toBeLessThanOrEqual(width);expect(result.width).toBeGreaterThanOrEqual(width*.85);
    expect(actual.length).toBe(original.length);expect(variance(actual)).toBeLessThanOrEqual(variance(original)+.5);
  }
 });
 it('retains the full measure for a single line and long articles',()=>{
  const one=prepareRichInline([{width:20}]);expect(balanceInlineWidth(one,300)).toEqual({width:300,lines:1});
  const long=prepareRichInline(Array.from({length:20},()=>({width:60})));expect(balanceInlineWidth(long,100)).toEqual({width:100,lines:20});
 });
 it.each([0,-1,NaN,Infinity])('rejects an unusable container width %s',width=>expect(balanceInlineWidth(prepareRichInline([{width:20}]),width)).toEqual({width:0,lines:0}));
 it('renders accessible native prose on the server without canvas or measurement',async()=>{
  const source='Review <Status status="success">completed</Status>, with **clear** text.';
  for(const layout of ['balanced','natural'] as const){const html=await mdxHtml(source,{layout});expect(html).toMatch(/<strong>(?:<span[^>]*>)*clear(?:<\/span>)*<\/strong>/);expect(html).toContain('tasty-badge-success');expect(html).not.toContain('max-inline-size');expect(html).not.toContain('data-layout-engine');}
 });
});
