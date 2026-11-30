import { beforeAll, describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { LUCIDE_ICON_NAMES, LucideIcon, preloadLucideIcons, Icon, Line, Status, Text, Bar } from '../src/tasty/index';
import { barChartGeometry } from '../src/tasty/components';
import type { SeriesRecord } from '../src/tasty/schema';
import { html, mdxHtml, text } from './helpers';
// Lucide components load lazily; server rendering (and exact name checks) need the collection first.
beforeAll(() => preloadLucideIcons());
const series: SeriesRecord = {kind:'series',label:'Example observations',unit:'items',order:'ordinal',labels:['A','B','C','D'],values:[-4,null,0,8],domain:[-5,10],source:'demo'};
const bars = { values: [-4, null, 0, 8], labels: ['A','B','C','D'], domain: [-5, 10] as const, unit: 'items' };
describe('usable taxonomy components', () => {
  it('preserves wrapper prose, renders semantic tokens, and describes every chart value', () => {
    const markup=html(<p>Status: <Status status="success">Completed</Status>; <Text color="red" size="small" face="mono">declined</Text>. Observations: <Bar {...bars}>activity</Bar>.</p>);
    expect(text(markup)).toContain('Status: Completed; declined. Observations: activity');
    for (const expected of ['tasty-badge-success','tasty-color-red','tasty-size-small','role="img"','B: missing','zero baseline']) expect(markup).toContain(expected);
  });
  it('keeps signed bars at zero and leaves missing slots without inventing values', () => {
    const geometry=barChartGeometry(series);
    expect(geometry.bars.map(bar=>bar.index)).toEqual([0,2,3]);
    expect(geometry.bars[0].y).toBe(geometry.baseline);
    expect(geometry.bars[2].y+geometry.bars[2].height).toBeCloseTo(geometry.baseline);
    expect(geometry.bars[1].height).toBe(0);
    expect(barChartGeometry({...series,values:[3,4],labels:['A','B'],domain:[2,5]}).domain).toEqual([0,5]);
    expect(barChartGeometry({...series,values:[-3,-4],labels:['A','B'],domain:[-5,-2]}).domain).toEqual([-5,0]);
    const extreme=barChartGeometry({...series,values:[-Number.MAX_VALUE,Number.MAX_VALUE],labels:['A','B'],domain:[-Number.MAX_VALUE,Number.MAX_VALUE]});
    expect(extreme.bars.every(bar=>Number.isFinite(bar.height))).toBe(true);
  });
  it.each(['<Status status="other">x</Status>','<Status>x</Status>','<Text color="url(javascript:alert(1))">x</Text>','<Text size="huge">x</Text>','<Text style={{color:"red"}}>x</Text>','<Bar value={5}>x</Bar>','<Bar values={[1,2]} onClick={() => 1}>x</Bar>'])('rejects unsafe or unsupported props: %s', async markup => {
    await expect(mdxHtml(`Before ${markup} after.`)).rejects.toThrow();
  });
  it.each(['check','circle-check','warning','trend-up','trend-down','star','arrow-right'])('renders registered glyph %s without altering text', name=> {
    const markup=html(<p>State: <Icon kind="glyph" name={name}>anchor</Icon>.</p>);
    expect(text(markup)).toMatch(/^State: .?anchor\.$/u); expect(markup).toContain('aria-hidden="true"');
  });
});

describe('full Lucide catalog and semantic chart colors', () => {
  it.each([...LUCIDE_ICON_NAMES])('renders the %s icon as inline SVG with a preserved text anchor', name => {
    const markup=html(<p>State: <Icon kind="lucide" name={name} color="green">Completed</Icon>.</p>);
    expect(markup).toContain('<svg'); expect(markup).toContain('tasty-color-green'); expect(text(markup)).toBe('State: Completed.');
  });
  it.each(['<Icon kind="lucide" name="constructor">x</Icon>','<Icon kind="lucide" name="check" color="pink">x</Icon>','<Bar values={[1,2]} color="var(--evil)">x</Bar>','<Line values={[1,2]} color="red; x">x</Line>'])('rejects unregistered symbols and colors: %s', async markup => {
    await expect(mdxHtml(`State: ${markup}.`)).rejects.toThrow();
  });
});

describe('catalog completeness and microchart fidelity', () => {
  it('matches every installed dynamic catalog name', async () => {
    const {default: installed}=await import('lucide-react/dynamicIconImports');
    expect([...LUCIDE_ICON_NAMES]).toEqual(Object.keys(installed).sort());
    expect(LUCIDE_ICON_NAMES.length).toBeGreaterThan(2000);
    expect(renderToStaticMarkup(<LucideIcon name="accessibility" />)).toContain('<svg');
    expect(renderToStaticMarkup(<LucideIcon name="constructor" />)).toBe('');
  });
  it('draws the endpoint marker and retains isolated observations', () => {
    const markup=html(<p>Trend <Line {...bars}>activity</Line>.</p>);
    expect(markup.match(/<circle /g)?.length).toBe(2);
    expect(markup).toContain('tasty-chart-anchor');
    expect(html(<p>Trend <Line values={[1,2,3,4]}>activity</Line>.</p>).match(/<circle /g)).toHaveLength(1);
  });
});
