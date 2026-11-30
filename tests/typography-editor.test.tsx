import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {ArtText,MixedType,Sticker} from '../src/tasty/mdx';

describe('composable typography',()=>{
 it('replaces every selected case-sensitive letter with the chosen font',()=>{
  const html=renderToStaticMarkup(<MixedType letters="AN" font="serif">ANNA anna</MixedType>);
  expect(html.match(/tasty-mixed-letter/g)).toHaveLength(4);
  expect(html.match(/tasty-face-serif/g)).toHaveLength(4);
  expect(html).not.toContain('tasty-mixed-swash');
  expect(renderToStaticMarkup(<MixedType letters="" font="serif">ANNA</MixedType>)).not.toContain('tasty-mixed-letter');
  expect(renderToStaticMarkup(<MixedType letters="Z">Z</MixedType>)).toContain('tasty-face-grand-hotel');
  expect(renderToStaticMarkup(<MixedType letters="a" fontFamily="My Script">a</MixedType>)).toContain('font-family:My Script');
 });
 it('moves stickers visually with em offsets while keeping inline dimensions',()=>{
  const html=renderToStaticMarkup(<Sticker offset={[0.2,-0.3]} rotate={-15}/>);
  expect(html).toContain('translate:0.2em -0.3em');expect(html).toContain('width:1em');expect(html).toContain('rotate:-15deg');
 });
 it('works inline without ArtText and preserves nested markup and media order',()=>{
  const html=renderToStaticMarkup(<p>Before <MixedType>ANY <strong>ONE</strong><Sticker kind="sparkles" alt="Star"/> TIME</MixedType> after</p>);
  expect(html).not.toContain('<div');expect(html).toContain('tasty-mixed-letter');expect(html).toContain('<strong>');
  expect(html.indexOf('</strong>')).toBeLessThan(html.indexOf('tasty-sticker'));
  expect(html.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]*>/g,'')).toBe('Before ANY ONE TIME after');
 });
 it('keeps layout independent and supports custom accessible stickers',()=>{
  expect(renderToStaticMarkup(<ArtText>ANYTHING</ArtText>)).not.toContain('tasty-mixed-letter');
  const html=renderToStaticMarkup(<Sticker src="/eye.png" alt="Eye" size="2em"/>);
  expect(html).toContain('aria-label="Eye"');expect(html).toContain('width:2em');expect(html).toContain('src="/eye.png"');
 });
 it('gives repeated globe SVGs independent gradient and clip IDs',()=>{
  const html=renderToStaticMarkup(<><Sticker/><Sticker/></>);
  const ids=Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1]);
  expect(ids).toHaveLength(6);expect(new Set(ids).size).toBe(6);
  ids.forEach(id=>expect(html).toContain(`url(#${id})`));
 });
});
