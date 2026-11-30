import {describe,it,expect} from 'vitest';
import {boxSummary,normalized} from '../src/tasty/sparkline-adapter';
import {mdxHtml} from './helpers';
describe('source-adapted idioms',()=>{
 it('uses upstream quartiles and actual in-fence whiskers without mutating observations',()=>{
  const values=[42,10,11,12,13,14,15,16,17,null];
  expect(boxSummary(values)).toEqual({q1:11.5,median:14,q3:16.5,low:10,high:17,outliers:[42],count:9});
  expect(values[0]).toBe(42);expect(boxSummary([null])).toBeNull();
  expect(boxSummary([3])).toMatchObject({q1:3,median:3,q3:3,low:3,high:3});
  expect(boxSummary([4,4,4,4])).toMatchObject({q1:4,q3:4,outliers:[]});
  expect(boxSummary([1,2,3,4])).toMatchObject({q1:1.5,median:2.5,q3:3.5});
 });
 it('keeps finite coordinates for extreme finite domains',()=>{
  expect(normalized(0,[-Number.MAX_VALUE,Number.MAX_VALUE])).toBe(.5);
  expect(boxSummary([Number.MAX_VALUE,Number.MAX_VALUE])?.median).toBe(Number.MAX_VALUE);
 });
 it.each([
  '<Bullet values="80,65,100,75,50" color="blue">65 tasks delivered</Bullet> against a target of 80.',
  '<Box values="10,11,12,13,14,15,16,17,42" unit="ms">Response times</Box> cluster between 10 and 17 ms.',
 ])('renders an accessible inspectable idiom without a modal: %s',async source=>{
  const html=await mdxHtml(source);
  expect(html).toContain('<svg');expect(html).not.toContain('<title');expect(html).toContain('aria-describedby=');expect(html).not.toContain('NaN');expect(html).not.toContain('<dialog');expect(html).not.toContain('aria-haspopup');
  expect(html).toContain('tabindex="0"');
 });
 it.each([[80,65,50,100],[80,65,null],[80,65,0],[80,65,100,100],[-1,65,100]])('rejects invalid bullet fields %j',async(...values)=>{
  await expect(mdxHtml(`Delivery <Bullet values={${JSON.stringify(values)}}>progress</Bullet>.`)).rejects.toThrow('Bullet');
 });
 it('allows missing target/actual but requires observed ranges',async()=>{
  expect(await mdxHtml('Delivery <Bullet values={[null,null,100,75,50]}>progress</Bullet>.')).toContain('<svg');
 });
 it('requires observations for a distribution and rejects unsupported props',async()=>{
  await expect(mdxHtml('Times <Box values={[null,null,null]}>distribution</Box>.')).rejects.toThrow('Box requires at least one observed value');
  for(const name of ['Discrete','Tristate','Bullet','Box'])await expect(mdxHtml(`The <${name} value={12}>data</${name}>.`)).rejects.toThrow('unsupported prop "value"');
 });
});
