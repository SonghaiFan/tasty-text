import {describe,it,expect} from 'vitest';
import {inlineSeries} from '../src/tasty/inline-series';
import {mdxHtml,text} from './helpers';
const chart=(props:string,type='Line')=>mdxHtml(`Visits <${type} ${props}>rose</${type}>.`);
const series=(props:Record<string,unknown>,type='Sparkline')=>inlineSeries(props,'rose',type,500);
describe('lightweight chart authoring',()=>{
 it.each(['Line','Bar','Discrete','Tristate','Box'])('supports inline %s values',async type=>{
  const html=await chart('values="12,18,null,23"',type);
  expect(text(html)).toContain('Visits rose');expect(html).toContain('missing');expect(html).not.toContain('Invalid');
  expect(series({values:'12,18,null,23'}).labels).toEqual(['1','2','3','4']);
 });
 it('supports optional metadata and explicit shared domains',async()=>{
  expect(series({values:'1,2',labels:'Mon,Tue',unit:'visits',domain:'0,10',source:'Author records'}).domain).toEqual([0,10]);
  expect(await chart('values="1,2" labels="Mon,Tue" unit="visits" domain="0,10"')).toContain('Mon: 1');
 });
 it('labels bullet fields and uses a zero baseline',()=>expect(series({values:'80,65,100,75,50'},'Bullet').labels.slice(0,2)).toEqual(['Target','Actual']));
 it.each(['values=""','values="1,,2"','values="NaN,2"','values="Infinity,2"','values="0x10,2"','values="1,2" labels="one"','values="1,2" domain="2,1"','values="1,2" domain="0,1"','values="1,2" data="x"'])('rejects ambiguous or unsafe input %s',async props=>{
  await expect(chart(props)).rejects.toThrow();
 });
 it('caps the observation count',()=>expect(()=>inlineSeries({values:'1,2,3'},'x','Sparkline',2)).toThrow('observation limit'));
 it.each(['0,0','7,7','-7,-7','null,null','1e308,1e308'])('normalizes constant or missing series %s',values=>{const d=series({values}).domain;expect(d[0]<d[1]).toBe(true);expect(d.every(Number.isFinite)).toBe(true);});
});
