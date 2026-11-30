import {describe,it,expect} from 'vitest';
import {fitMedia} from '../src/tasty/visual-media';
describe('retained media crop geometry',()=>{
 const frame={left:100,top:200,width:200,height:40};
 it('covers the text thumbnail without distorting a square image',()=>{
  expect(fitMedia(frame,1,true)).toEqual({left:0,top:-80,width:200,height:200});
 });
 it('contains the entire image in its expanded frame',()=>{
  expect(fitMedia({left:0,top:0,width:600,height:400},1,false)).toEqual({left:100,top:0,width:400,height:400});
 });
 it('preserves the video aspect ratio at both ends',()=>{
  for(const cover of [true,false]){const r=fitMedia(frame,16/9,cover);expect(r.width/r.height).toBeCloseTo(16/9);expect(r.left+r.width/2).toBeCloseTo(100);expect(r.top+r.height/2).toBeCloseTo(20);}
 });
 it('has a finite placeholder before metadata loads',()=>expect(Object.values(fitMedia(frame,NaN,true)).every(Number.isFinite)).toBe(true));
});
