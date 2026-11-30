import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {TypeComposition,TypeLine,TypeRun,TypeSlot} from '../src/tasty';
import {evaluate} from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import {tastyComponents} from '../src/tasty/mdx';

describe('display typography',()=>{
 it('preserves semantic text with reusable styles and per-run overrides',()=>{
  const html=renderToStaticMarkup(<TypeComposition as="h1" variants={{swash:{font:'spectral',weight:700,advance:.8,scale:[.9,1.1],features:{swsh:1}}}}><TypeLine fit leading={.9}><TypeRun variant="swash" weight={400} kern={-.04}>N</TypeRun><TypeRun>EXT</TypeRun></TypeLine></TypeComposition>);
  expect(html).toMatch(/^<h1/);expect(html).toContain('>N</span>');expect(html).toContain('>EXT</span>');expect(html).toContain('width:0.8em');expect(html).toContain('margin-inline-start:-0.04em');expect(html).toContain('font-weight:400');expect(html).toContain('scale(0.9, 1.1)');expect(html).toContain('tasty-face-spectral');expect(html).toContain('&quot;swsh&quot; 1');expect(html).not.toContain('position:absolute');
 });
 it('supports custom fonts, axes and decorative slots without hidden duplicate text',()=>{
  const html=renderToStaticMarkup(<TypeLine><TypeRun fontFamily="My Swash" axes={{wght:850,opsz:72}} offset={[.02,-.1]} rotate={-8}>A</TypeRun><TypeSlot width={1.2} height={.8}><img src="/eye.jpg" alt=""/></TypeSlot></TypeLine>);
  expect(html).toContain('font-family:My Swash');expect(html).toContain('&quot;opsz&quot; 72');expect(html).toContain('translate(0.02em, -0.1em) rotate(-8deg)');expect(html).toContain('aria-hidden="true"');expect(html.match(/>A</g)).toHaveLength(1);
 });
 it('lets an explicit built-in font replace a custom-font variant',()=>{
  const html=renderToStaticMarkup(<TypeComposition variants={{script:{fontFamily:'Custom Swash',italic:true}}}><TypeRun variant="script" font="geist" italic={false}>A</TypeRun></TypeComposition>);
  expect(html).toContain('tasty-face-geist');expect(html).toContain('font-style:normal');expect(html).not.toContain('font-family:Custom Swash');
 });
 it('renders a standard MDX composition with the exported component map',async()=>{
  const {default:Content}=await evaluate('<TypeComposition as="h2"><TypeLine fit><TypeRun font="spectral">Hello</TypeRun></TypeLine></TypeComposition>',runtime);
  const html=renderToStaticMarkup(<Content components={tastyComponents}/>);
  expect(html).toMatch(/^<h2/);expect(html).toContain('tasty-face-spectral');expect(html).toContain('>Hello</span>');
 });
 it('exports the same primitives for standard MDX',()=>{
  expect(tastyComponents.TypeComposition).toBe(TypeComposition);expect(tastyComponents.TypeLine).toBe(TypeLine);expect(tastyComponents.TypeRun).toBe(TypeRun);expect(tastyComponents.TypeSlot).toBe(TypeSlot);
 });
 it('rejects unknown styles and invalid font settings or geometry',()=>{
  expect(()=>renderToStaticMarkup(<TypeRun variant="missing">A</TypeRun>)).toThrow('Unknown typography variant');
  expect(()=>renderToStaticMarkup(<TypeRun features={{'not-a-tag':1}}>A</TypeRun>)).toThrow('OpenType');
  expect(()=>renderToStaticMarkup(<TypeRun axes={{wght:NaN}}>A</TypeRun>)).toThrow('OpenType');
  expect(()=>renderToStaticMarkup(<TypeRun advance={-1}>A</TypeRun>)).toThrow('non-negative');
  expect(()=>renderToStaticMarkup(<TypeSlot width={Infinity}/>)).toThrow('finite');
  expect(()=>renderToStaticMarkup(<TypeLine leading={0}>A</TypeLine>)).toThrow('positive');
 });
});
