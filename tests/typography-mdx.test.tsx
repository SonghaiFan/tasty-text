import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {compileMdx} from '../src/shared/compile-mdx';
import {typographyExample,playgroundExamples} from '../src/playground/examples';
import {storySource} from '../src/shared/apollo-story';
import {preloadLucideIcons} from '../src/tasty/icons';
import {tastyComponents,TastyText} from '../src/tasty/mdx';

describe('playground MDX source',()=>{
 it('uses the full shared Apollo source without named-data bindings',()=>{expect(playgroundExamples.find(item=>item.id==='apollo')?.source).toBe(storySource);expect(storySource).toContain('Six journeys.');expect(storySource).toContain('<Discrete');expect(storySource).toContain('<Bar');expect(storySource).not.toMatch(/<(?:Bullet|Box|Progress|Status|Icon|Value|Pie)\b/);expect(storySource).not.toMatch(/data=|evidence=/);});
 it.each(playgroundExamples)('renders the $id example with the shared MDX renderer',async({source})=>{
  expect(source).not.toMatch(/\bevidence=|\bdata=/);
  const Content=await compileMdx(source);
  expect(renderToStaticMarkup(<TastyText><Content components={{...tastyComponents,TastyText}}/></TastyText>)).toBeTruthy();
 });
 it('shares loaded Lucide icons between Icon and Sticker',async()=>{
  await preloadLucideIcons(['heart']);
  const Content=await compileMdx('<Icon name="heart" />\n\n<Sticker name="heart" rotate={20} />');
  const html=renderToStaticMarkup(<Content components={tastyComponents}/>);
  expect(html.match(/class="lucide lucide-heart/g)).toHaveLength(2);
  expect(html).toContain('rotate:20deg');
 });
 it('reports an unknown sticker icon instead of silently showing nothing',async()=>{
  await preloadLucideIcons(['heart']);
  const Content=await compileMdx('<Sticker name="not-an-icon" />');
  expect(()=>renderToStaticMarkup(<Content components={tastyComponents}/>)).toThrow('Unknown Lucide icon');
 });
 it('renders the actual editable MDX with inline component props',async()=>{
  const Content=await compileMdx(typographyExample);
  const html=renderToStaticMarkup(<Content components={tastyComponents}/>);
  expect(html).toContain('data-template="literary"');expect(html).toContain('tasty-face-grand-hotel');
  expect(html.match(/tasty-mixed-letter/g)).toHaveLength(1);
  expect(html).not.toContain('tasty-sticker');
 });
 it('accepts composition edits and independent sticker settings',async()=>{
  const Content=await compileMdx('<MixedType letters="A" font="serif">ABC</MixedType>\n\n<Sticker rotate={30} /><Sticker rotate={-20} />');
  const html=renderToStaticMarkup(<Content components={tastyComponents}/>);
  expect(html).toContain('tasty-face-serif');expect(html).toContain('rotate:30deg');expect(html).toContain('rotate:-20deg');
 });
 it('reports malformed MDX and compiles corrected input',async()=>{
  await expect(compileMdx('<Sticker rotate={')).rejects.toThrow();
  const Content=await compileMdx('<Sticker rotate={10} />');
  expect(renderToStaticMarkup(<Content components={tastyComponents}/>)).toContain('rotate:10deg');
 });
});
