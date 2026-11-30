import {describe,it,expect} from 'vitest';
import {compile,evaluate} from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import {renderToStaticMarkup} from 'react-dom/server';
import {TastyText,tastyComponents,Bar,Term,Line,Paragraph} from '../src/tasty/mdx';
import {readFileSync} from 'node:fs';
describe('official MDX integration',()=>{
 it('compiles a real MDX module with exports, expressions, arrays and mapped inline components',async()=>{
  const {default:Content}=await evaluate(readFileSync(new URL('../examples/standard-mdx/Story.mdx',import.meta.url),'utf8'),runtime);
  const html=renderToStaticMarkup(<TastyText layout="optimized"><Content components={tastyComponents}/></TastyText>);
  expect(html.replace(/<[^>]+>/g,'')).toContain('5 observations');expect(html).toContain('tasty-fixed-bars');expect(html).toContain('Female: 12');expect(html).toContain('data-layout="optimized"');expect(html).toMatch(/<strong>(?:<span[^>]*>)*Markdown(?:<\/span>)*<\/strong>/);expect(html).not.toContain('Invalid');
 });
 it('accepts standard named-import MDX syntax without the restricted parser',async()=>{
  const compiled=String(await compile(`import {Line} from 'tasty-text/mdx'\n\nVisits <Line values={[1,2,3]}>grew</Line>.`));
  expect(compiled).toContain('tasty-text/mdx');expect(compiled).toContain('values: [1, 2, 3]');
 });
 it('keeps custom React children and paragraph attributes',()=>{
  const html=renderToStaticMarkup(<TastyText layout="natural"><Paragraph id="intro" lang="en"><Term definition="A delay"><em>latency</em></Term> <Line values={[1,2]}>growth</Line></Paragraph></TastyText>);
  expect(html).toContain('id="intro"');expect(html).toContain('<em>latency</em>');expect(html).toContain('data-layout="natural"');
 });
 it('uses the same validation and keeps components inline',()=>{
  expect(()=>renderToStaticMarkup(<Bar values={[[1,2]]} groups={['Only one']}>bad</Bar>)).toThrow();
  const html=renderToStaticMarkup(<p>Visits <Bar values={[1,2,3]}>grew</Bar>.</p>);
  expect(html).not.toMatch(/<(div|section|article)/);expect(html).toContain('<svg');
 });
});
