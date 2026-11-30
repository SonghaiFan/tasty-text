import {describe,it,expect} from 'vitest';
import {clipBounds,claimPlayback} from '../src/tasty/media-playback';
import {mdxHtml,text} from './helpers';
describe('in-context media',()=>{
 it('keeps the words and renders an inline audio clip control',async()=>{
  const html=await mdxHtml('Hear <Audio src="/chime.mp3" start={2} end={3.7} caption="Three descending notes">the ending</Audio>.');
  expect(text(html)).toContain('Hear the ending');expect(html).toContain('Play audio: the ending');expect(html).toContain('aria-pressed="false"');expect(html).toContain('1.7s');
  expect(html).not.toContain('aria-haspopup');expect(html).not.toMatch(/<audio[^>]*src=/);
 });
 it.each(['start={-1}','start={2} end={2}','end={0}','start="2"','end={Infinity}'])('rejects invalid clip attributes %s',async attrs=>{
  await expect(mdxHtml(`Hear <Audio src="/clip.mp3" ${attrs}>this</Audio>.`)).rejects.toThrow();
 });
 it('clamps an explicit endpoint to duration and rejects clips outside the source',()=>{
  expect(clipBounds(4,2,8)).toEqual({start:2,end:4});expect(clipBounds(4)).toEqual({start:0,end:4});
  for(const [duration,start,end] of [[NaN,0,2],[Infinity,0,2],[4,4,8],[4,3,2],[4,-1,2]])expect(clipBounds(duration,start,end)).toBeNull();
 });
 it('pauses only the previous Tasty Text player in the same document',()=>{
  const ownerDocument={} as Document;let pauses=0;
  const first={ownerDocument,pause:()=>{pauses++;}} as HTMLMediaElement;
  const second={ownerDocument,pause:()=>{}} as HTMLMediaElement;
  claimPlayback(first);claimPlayback(first);expect(pauses).toBe(0);claimPlayback(second);expect(pauses).toBe(1);
  claimPlayback({ownerDocument:{} as Document,pause:()=>{}} as HTMLMediaElement);expect(pauses).toBe(1);
 });
});
