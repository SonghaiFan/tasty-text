import { describe, expect, it } from 'vitest';
import { evaluate, compile } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import { renderToStaticMarkup } from 'react-dom/server';
import { TastyText, tastyComponents } from '../src/tasty/mdx';
import { tastyVariablePlugins } from '../src/tasty/mdx-variables';

async function render(source: string) {
  const {default: Content} = await evaluate(source, {...runtime, ...tastyVariablePlugins});
  return renderToStaticMarkup(<TastyText layout="natural"><Content components={tastyComponents}/></TastyText>);
}

describe('reactive MDX slider expressions', () => {
  it('renders initial values, arithmetic and conditions during SSR', async () => {
    const html = await render('<Slider name="minutes" label="Minutes" defaultValue={30} />\n\n{minutes} minutes, {minutes * 7} pages, {minutes > 20 ? "more" : "less"}.');
    expect(html.replace(/<[^>]*>/g, '')).toContain('30 minutes, 210 pages, more.');
  });
  it('supports references before sliders, multiple variables and JSX props', async () => {
    const html = await render('{minutes * days}\n\n<Slider name="minutes" label="Minutes" defaultValue={30} />\n\n<Slider name="days" label="Days" defaultValue={7} />\n\n<span title={String(minutes + days)}>{minutes + days}</span>');
    expect(html).toContain('210');
    expect(html).toContain('title="37"');
  });
  it('preserves exported values and callback-local shadowing', async () => {
    const html = await render('export const initial = 30\n\n<Slider name="minutes" label="Minutes" defaultValue={initial} />\n\n{[1,2].map(minutes => minutes * 2).join(",")} {minutes * 7}');
    expect(html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ')).toContain('2,4 210');
  });
  it('normalizes the initial value using the same bounds and step as Slider', async () => {
    const html = await render('<Slider name="n" label="N" min={10} max={50} step={5} defaultValue={33} />\n\nValue {n}.');
    expect(html.replace(/<[^>]*>/g, '')).toContain('Value 35.');
  });
  it.each([
    ['<Slider name="not-valid" label="N" />', 'valid JavaScript'],
    ['<Slider name="class" label="N" />', 'valid JavaScript'],
    ['export const minutes = 3\n\n<Slider name="minutes" label="N" />', 'conflicts'],
    ['<Slider name="n" label="A" />\n\n<Slider name="n" label="B" />', 'more than once'],
  ])('reports invalid declarations clearly', async (source, error) => {
    await expect(compile(source, tastyVariablePlugins)).rejects.toThrow(error);
  });
  it('leaves ordinary MDX alone', async () => {
    expect((await render('export const n = 3\n\nValue {n * 2}.')).replace(/<[^>]*>/g, '')).toContain('Value 6.');
  });
});


describe('plain MDX const blocks', () => {
  it('supports declarations, conditional status props and named case lookup', async () => {
    const html = await render(`const year = 2026;
const state = year >= 1980 ? 'done' : 'pending';
const labels = { done: 'Eradicated', pending: 'Not yet eradicated' };

<Status status={state === 'done' ? 'success' : 'warning'}>{labels[state]}</Status>

{year >= 1980 && <span>Milestone reached</span>}`);
    expect(html).toContain('tasty-badge-success');
    expect(html).toContain('Eradicated');
    expect(html).toContain('Milestone reached');
    expect(html).not.toContain('const year');
  });
  it('supports multiple declaration blocks and multiline objects', async () => {
    const html = await render('const year = 1970\n\nconst labels = {\n yes: "done",\n\n no: "pending"\n}\n\nResult {year >= 1980 ? labels.yes : labels.no}.');
    expect(html.replace(/<[^>]*>/g, '')).toContain('Result pending.');
  });
  it('preserves fenced code and inline code', async () => {
    const html = await render('```js\nconst year = 2026;\n```\n\n`const other = 1`');
    expect(html).toContain('const year = 2026;');
    expect(html).toContain('const other = 1');
  });
  it('shares constants with named sliders and rejects name conflicts', async () => {
    expect(await render('const initial = 30\n\n<Slider name="minutes" label="Minutes" defaultValue={initial} />\n\n{minutes * 7}')).toContain('210');
    await expect(render('const minutes = 30\n\n<Slider name="minutes" label="Minutes" />')).rejects.toThrow('conflicts');
  });
  it('reports malformed declarations', async () => {
    await expect(render('const year = ;\n\n{year}')).rejects.toThrow('Invalid const block');
  });
});


describe('const declarations beside prose', () => {
  it('supports separate blocks and preserves declaration order', async () => {
    const html = await render(`## Milestones

const year = 1970;

Selected year: {year}.

const eradicated = year >= 1980;

<Status status={eradicated ? 'success' : 'warning'}>{eradicated ? 'Eradicated' : 'Not yet eradicated'}</Status>`);
    expect(html).toContain('Selected year: 1970.');
    expect(html).toContain('tasty-badge-warning');
    expect(html).not.toContain('const eradicated');
  });
  it('preserves literal const text in fences, quotes and prose', async () => {
    const html = await render('Intro\n\n```js\nconst hidden = 1;\n```\n\n> const quoted = 2;\n\nProse continues\nconst literal = 3;\n\nconst real = 4;\n\nResult {real}.');
    expect(html).toContain('const hidden = 1;');
    expect(html).toContain('const quoted = 2;');
    expect(html).toContain('const literal = 3;');
    expect(html).toContain('Result 4.');
  });
  it('rejects duplicate names across blocks', async () => {
    await expect(render('const year = 1980;\n\nText.\n\nconst year = 2026;\n\n{year}')).rejects.toThrow();
  });
});


it('preserves blank lines inside const template literals', async () => {
  const html = await render('Heading\n\nconst text = `first\n\nlast`;\n\n{text}');
  expect(html).toContain('first');
  expect(html).toContain('last');
});
