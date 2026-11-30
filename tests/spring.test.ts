import {describe,it,expect} from 'vitest';
import {springStep} from '../src/tasty/spring';
describe('critical media spring',()=>{
 it('settles monotonically from rest without overshoot',()=>{let x=0,v=0;for(let i=0;i<120;i++){const next=springStep(x,v,300,1/120);expect(next[0]).toBeGreaterThanOrEqual(x);expect(next[0]).toBeLessThanOrEqual(300);[x,v]=next;}expect(x).toBeCloseTo(300,3);});
 it('preserves position and velocity at the instant of reversal',()=>{const [x,v]=springStep(0,0,300,.08);expect(springStep(x,v,0,0)).toEqual([x,v]);const next=springStep(x,v,0,.001);expect(next[0]).toBeGreaterThan(x);expect(next[1]).toBeGreaterThan(0);});
 it('has the same result at different frame rates',()=>{let x=0,v=0;for(let i=0;i<60;i++)[x,v]=springStep(x,v,100,1/60);const exact=springStep(0,0,100,1);expect(x).toBeCloseTo(exact[0],8);expect(v).toBeCloseTo(exact[1],8);});
});
describe('crisp preview spring',()=>{
 it('arrives quickly with a small overshoot and settles',()=>{
  let x=0,v=0,peak=0;
  for(let i=0;i<120;i++){[x,v]=springStep(x,v,100,1/120,.22,.82);peak=Math.max(peak,x);if(i===23)expect(x).toBeGreaterThan(98);}
  expect(peak).toBeGreaterThan(100);expect(peak).toBeLessThan(102);
  expect(x).toBeCloseTo(100,5);expect(v).toBeCloseTo(0,5);
 });
 it('preserves velocity on reversal and is independent of frame rate',()=>{
  const [x,v]=springStep(0,0,100,.05,.22,.82);
  const reversed=springStep(x,v,0,0,.22,.82);
  expect(reversed[0]).toBeCloseTo(x,10);expect(reversed[1]).toBeCloseTo(v,10);
  let a=0,b=0;for(let i=0;i<24;i++)[a,b]=springStep(a,b,100,1/120,.22,.82);
  const direct=springStep(0,0,100,.2,.22,.82);
  expect(a).toBeCloseTo(direct[0],8);expect(b).toBeCloseTo(direct[1],8);
 });
});
