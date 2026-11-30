import {describe,it,expect} from 'vitest';
import {mdxHtml,text} from './helpers';
describe('real pie and media components',()=>{
 it('renders a portion with its exact label and keeps the words',async()=>{
  const html=await mdxHtml('Done: <Pie value={3} total={8} unit="tasks" color="green">three tasks</Pie>.');
  expect(html).toContain('3 of 8 tasks');expect(html).toContain('<path');expect(text(html)).toContain('Done: three tasks');
 });
 it.each([0,8])('handles exact endpoint %s with circle geometry',async value=>{
  const html=await mdxHtml(`Share <Pie value={${value}} total={8}>complete</Pie>.`);
  expect(html).not.toContain('<path');expect(html.match(/<circle/g)?.length).toBe(value===0?1:2);
 });
 it.each(['<Pie value={-1} total={8}>x</Pie>','<Pie value={9} total={8}>x</Pie>','<Pie value={0} total={0}>x</Pie>','<Pie data="share" value={3}>x</Pie>'])('rejects invalid portions %s',async markup=>{
  await expect(mdxHtml(`Before ${markup}.`)).rejects.toThrow();
 });
 it.each(['Image src="/sample.png" alt="Example image" caption="Sample"','Video src="https://example.com/movie.mp4" poster="/poster.png"','Audio src="./sound.wav"'])('renders media trigger without preloading resource: %s',async attrs=>{
  const name=attrs.split(' ')[0];const html=await mdxHtml(`Open <${attrs}>preview</${name}>.`);
  expect(text(html)).toContain('Open preview.');
  expect(html).toContain(name==='Audio'?'aria-label="Play audio: preview"':'aria-haspopup="dialog"');expect(html).not.toMatch(/<(img|video) /);expect(html).not.toMatch(/<audio[^>]*src=/);
 });
 it.each(['javascript:alert(1)','data:image/svg+xml,evil','//evil.example/file','mailto:a@b.test','https:evil.example/file','blob:https://example.com/1'])('rejects unsafe media url %s',async src=>{
  await expect(mdxHtml(`Open <Image src="${src}" alt="test">preview</Image>.`)).rejects.toThrow('Media src');
  await expect(mdxHtml(`Open <Video src="/clip.mp4" poster="${src}">preview</Video>.`)).rejects.toThrow('poster');
 });
 it('requires alt and rejects autoplay',async()=>{
  await expect(mdxHtml('Open <Image src="/x.png">preview</Image>.')).rejects.toThrow('alt');
  await expect(mdxHtml('Open <Video src="/x.mp4" autoPlay="true">preview</Video>.')).rejects.toThrow('unsupported prop');
 });
});
