import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {TastyText,Line,Bar} from '../src/tasty/mdx';
import {inlineSeries} from '../src/tasty/inline-series';

describe('React array props reach the series validator unchanged',()=>{
 it('keeps commas inside labels and groups',()=>{
  const html=renderToStaticMarkup(<TastyText><p>Visits <Line values={[1,2]} labels={['Paris, France','Lyon, France']}>rose</Line>.</p></TastyText>);
  expect(html).toContain('Paris, France: 1');expect(html).not.toContain('Invalid');
  const bars=renderToStaticMarkup(<TastyText><p>Staff <Bar values={[[1,2],[3,null]]} labels={['Q1','Q2']} groups={['Full-time, permanent','Casual']}>by quarter</Bar>.</p></TastyText>);
  expect(bars).toContain('Full-time, permanent: 1');expect(bars).toContain('Casual: missing');
 });
 it('parses literal strings and arrays to the same series',()=>{
  expect(inlineSeries({values:'1:2,3:null',groups:'A,B'},'x','BarChart',500)).toEqual(inlineSeries({values:[[1,2],[3,null]],groups:['A','B']},'x','BarChart',500));
  expect(inlineSeries({values:'4,null,6',domain:'0,10'},'x','Sparkline',500)).toEqual(inlineSeries({values:[4,null,6],domain:[0,10]},'x','Sparkline',500));
 });
 it('still rejects non-numeric values',()=>{
  expect(()=>renderToStaticMarkup(<TastyText><p>x <Line values={[1,Number.NaN]}>y</Line>.</p></TastyText>)).toThrow(/invalid values/);
 });
});
import {Status,Box} from '../src/tasty/mdx';
describe('author-facing names',()=>{
 it('reports errors and display names with the tag the author wrote',()=>{
  expect(Line.displayName).toBe('TastyLine');expect(Status.displayName).toBe('TastyStatus');
  expect(()=>renderToStaticMarkup(<TastyText><p>a <Line values={[1,2]} fill={'bold' as 'soft'}>b</Line>.</p></TastyText>)).toThrow(/^Line: Line fill must/);
  expect(()=>renderToStaticMarkup(<TastyText><p>a <Status status={'odd' as 'info'}>b</Status>.</p></TastyText>)).toThrow(/^Status: Status requires/);
  expect(()=>renderToStaticMarkup(<TastyText><p>a <Box values={[null]}>b</Box>.</p></TastyText>)).toThrow(/^Box: Box requires/);
 });
});
