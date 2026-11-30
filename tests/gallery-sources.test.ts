import {readFileSync} from 'node:fs';
import {describe,it,expect} from 'vitest';
import {playgroundExamples} from '../src/playground/examples';

const source=(id:string)=>playgroundExamples.find(item=>item.id===id)!.source;
const values=(id:string)=>JSON.parse(source(id).match(/values=\{(\[[^}]+\])\}/)![1]);

describe('source-backed gallery',()=>{
 it('uses the complete UCI setosa petal-length subgroup',()=>{
  const rows=readFileSync(new URL('../examples/gallery/iris.data',import.meta.url),'utf8').trim().split('\n');
  const petals=rows.filter(row=>row.trim().endsWith('Iris-setosa')).map(row=>Number(row.split(',')[2]));
  expect(petals).toHaveLength(50);
  expect(values('component-boxplot')).toEqual(petals);
 });
 it('keeps the simulated CO₂ seasonality labelled and close to the NOAA record',()=>{
  const example=source('component-sparkline');
  // The example declares its series in standalone const blocks; evaluate exactly those lines.
  const declarations=example.split('\n').filter(line=>line.startsWith('const ')).join('\n');
  const {values:simulated,labels}=new Function(`${declarations}\nreturn {values,labels};`)() as {values:number[];labels:string[]};
  expect(example).toContain('<Line values={values} labels={labels}');
  expect(example).toMatch(/Simulated values .*not measured Mauna Loa observations/);
  expect(labels).toEqual(Array.from({length:24},(_,i)=>`${2020+Math.floor(i/12)}-${String(i%12+1).padStart(2,'0')}`));
  // Seasonal peak each May and a rising annual mean, like the observations.
  expect([simulated.indexOf(Math.max(...simulated.slice(0,12))),simulated.slice(12).indexOf(Math.max(...simulated.slice(12)))]).toEqual([4,4]);
  const mean=(xs:number[])=>xs.reduce((a,b)=>a+b,0)/xs.length;
  expect(mean(simulated.slice(12))).toBeGreaterThan(mean(simulated.slice(0,12)));
  const rows=readFileSync(new URL('../examples/gallery/co2-monthly-mlo.txt',import.meta.url),'utf8').split('\n');
  const observed=rows.map(row=>row.trim().split(/\s+/)).filter(row=>Number(row[0])>=2020&&Number(row[0])<=2021).map(row=>Number(row[3]));
  expect(observed).toHaveLength(24);
  expect(Math.max(...simulated.map((v,i)=>Math.abs(v-observed[i])))).toBeLessThan(4);
 });
 it('keeps Heathrow traffic in chronological order through the pandemic',()=>{
  expect(values('component-barchart')).toEqual([80.9,22.1,19.4,61.6,79.2,83.9]);
  expect(source('component-barchart')).toContain('["2019","2020","2021","2022","2023","2024"]');
 });
});
