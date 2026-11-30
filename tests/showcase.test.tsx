import {describe,it,expect} from 'vitest';
import {storySource,evidence} from '../src/showcase/story';
import {mdxHtml} from './helpers';

describe('Apollo editorial showcase',()=>{
 it('renders the story with contextual media, definitions and distinct comparisons',async()=>{
  const html=await mdxHtml(storySource);
  expect(html).not.toContain('tasty-invalid');
  for(const marker of ['tasty-audio','tasty-bars','tasty-term','tasty-wikipedia-trigger','tasty-media-trigger'])expect(html).toContain(marker);
  expect(storySource).not.toMatch(/__(PHOTO|AUDIO|VIDEO|POSTER)__/);
 });
 it('derives totals, shares, and changes from the same published observations',()=>{
  const samples=evidence.data.samples.values;
  expect(Number(samples.reduce((a,b)=>a+b,0).toFixed(2))).toBe(evidence.data.totalSamples.value);
  expect(Number(samples.slice(0,3).reduce((a,b)=>a+b,0).toFixed(2))).toBe(evidence.data.earlySamples.value);
  const distances=evidence.data.traverse.values;
  expect(distances.slice(1).map((n,i)=>Number((n-distances[i]).toFixed(2)))).toEqual(evidence.data.traverseChanges.values);
  expect(storySource).toContain('77.31');
  expect(JSON.stringify(evidence.sources)).toContain('nssdc.gsfc.nasa.gov');
 });
});
