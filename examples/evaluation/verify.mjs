/** Run after npm run build:lib. Verifies conditions and optionally creates local HTML stimuli. */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { compileDocument, projectText, exportPlainText, TastyReader } from '../../dist/index.js';
const base = new URL('./', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('manifest.json', base), 'utf8'));
const projections = new Map();
const exports = new Map();
let count = 0;
const html = process.argv.includes('--html');
const out = new URL('rendered/',base);
if (html) await mkdir(out,{recursive:true});
const css = html ? await readFile(new URL('../../dist/styles.css',base),'utf8') : '';
for (const item of [...manifest, ...['scales','symbol','missing'].map(name=>({id:`probe-${name}`, condition:'probe',source:`probe-${name}.mdx`,evidence:'probes.data.json'})), {id:'author-start',condition:'author',source:'author-start.mdx',evidence:'library.data.json'}]) {
  const source = await readFile(new URL(item.source,base),'utf8');
  const evidence = JSON.parse(await readFile(new URL(item.evidence,base),'utf8'));
  const doc = compileDocument(source,evidence,{locale:'en-AU'});
  assert.equal(doc.valid,true,`${item.source}: ${JSON.stringify(doc.diagnostics)}`);
  const projection = projectText(doc);
  const exported = exportPlainText(doc);
  assert.ok(exported.length > 0);
  if (['plain','typography','data'].includes(item.condition)) {
    if (!projections.has(item.id)) projections.set(item.id,projection);
    assert.equal(projection,projections.get(item.id),`${item.id} prose differs across conditions`);
    // Every condition includes the same explicit evidence paragraph, source and scale.
    const sharedEvidence = projection.slice(projection.indexOf('Evidence available to every reader'));
    assert.ok(exported.includes(sharedEvidence));
    if (item.condition === 'data') assert.ok(exported.includes('Notes\n'));
    exports.set(`${item.id}.${item.condition}`,exported);
  }
  if (html) {
    // Details are suppressed only because all observations/provenance are already in
    // identical, always-visible prose in each stimulus. This is a controlled study host.
    const body = renderToStaticMarkup(createElement(TastyReader,{document:doc,showDetails:false}));
    await writeFile(new URL(item.source.replace('.mdx','.html'),out),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Reading task</title><style>:root{color-scheme:light}body{margin:0;background:#fff;color:#202627;font:18px/1.8 Georgia,serif}main{max-width:680px;margin:auto;padding:32px 24px}${css}</style><body data-theme="light"><main>${body}</main></body></html>`);
  }
  count++;
}
console.log(`PASS: ${count} fixtures compile and strict-export; all 3 condition sets have identical prose projections and explicit evidence.`);
if(html) console.log('Local reading stimuli generated in examples/evaluation/rendered/.');
