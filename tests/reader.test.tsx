import { describe, expect, it } from 'vitest';
import { sparklineGeometry, describeSeries } from '../src/tasty/components/index.js';
import { Text, Icon, Value, Progress, Line, Term } from '../src/tasty/mdx';
import type { SeriesRecord } from '../src/tasty/schema.js';
import { html, text } from './helpers';

const series: SeriesRecord = { kind: 'series', label: 'Weekly sessions', unit: 'sessions', order: 'ordinal', labels: ['A', 'B', 'C', 'D', 'E'], values: [2, 4, null, 6, 8], domain: [0, 10], source: 'demo' };
const sessions = { values: [2, 4, null, 6, 8], labels: ['A', 'B', 'C', 'D', 'E'], domain: [0, 10] as const, unit: 'sessions' };

describe('reader meaning and inline DOM', () => {
  it('renders the core components as inline-compatible content', () => {
    const markup = html(<p>A <Text face="serif" mark="highlight">quiet <strong>phrase</strong></Text>, <Icon kind="glyph" name="check">approved</Icon>, <Value value={0.72} format="percent" precision={0} />, <Progress value={72} total={100} unit="tasks" />, <Line {...sessions}>changed</Line>, <Term definition="A supplied explanation.">term</Term>.</p>);
    const prose = markup.slice(markup.indexOf('<p'), markup.lastIndexOf('</p>') + 4);
    expect(prose).not.toMatch(/<(div|figure|details|section|article|p)[ >].*<(div|figure|details|section|article|p)[ >]/);
    for (const expected of ['72%', '72 of 100 tasks (72%)', 'aria-hidden="true"', 'aria-expanded="false"', 'aria-controls=', 'role="img"', 'aria-describedby=', 'C: missing']) expect(markup).toContain(expected);
  });

  it('breaks line geometry across null observations without interpolation', () => {
    const geometry = sparklineGeometry(series);
    expect(geometry.path.match(/M/g)).toHaveLength(2);
    expect(geometry.path.match(/L/g)).toHaveLength(2);
    expect(geometry.points.map(point => point.index)).toEqual([0, 1, 3, 4]);
    expect(geometry.path).not.toMatch(/[CQ]/);
    expect(describeSeries(series)).toContain('Y-domain: 0 to 10');
  });

  it('keeps coordinates finite across extreme finite domains', () => {
    const extreme = { ...series, labels: ['Low', 'Middle', 'High'], values: [-Number.MAX_VALUE, 0, Number.MAX_VALUE], domain: [-Number.MAX_VALUE, Number.MAX_VALUE] as [number, number] };
    const geometry = sparklineGeometry(extreme);
    expect(geometry.points.map(point => point.y)).toEqual([geometry.height - 2, geometry.height / 2, 2]);
    expect(geometry.path).not.toMatch(/NaN|Infinity/);
  });

  it('uses unique disclosure and SVG ids for repeated terms and series', () => {
    const markup = html(<p>A <Term definition="One.">term</Term> and <Term definition="Two.">term</Term>, <Line {...sessions} label="Weekly sessions">first</Line> and <Line {...sessions} label="Weekly sessions">second</Line>.</p>);
    const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    expect(ids.length).toBe(4);
    expect(markup).not.toContain('<title');
    expect(markup).toContain('aria-label="Weekly sessions"');
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('preserves adjacent punctuation, CJK and combining characters', () => {
    const markup = html(<p>中文<Text face="serif">词语é👩🏽‍💻</Text>。</p>);
    expect(text(markup)).toContain('中文词语é👩🏽‍💻。');
    expect(markup).toContain('tasty-text tasty-face-serif');
  });
});
