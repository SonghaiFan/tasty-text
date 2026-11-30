import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root = fileURLToPath(new URL('../', import.meta.url));
const directory = mkdtempSync(join(tmpdir(), 'tasty-package-'));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
function run(command, args, cwd) { return execFileSync(command, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
try {
  run(npm, ['pack', '--pack-destination', directory], root);
  const { readdirSync } = await import('node:fs');
  const archive = readdirSync(directory).find(name => name.endsWith('.tgz'));
  assert.ok(archive, 'npm pack produced a tarball');
  writeFileSync(join(directory, 'package.json'), JSON.stringify({name:'tasty-independent-consumer',private:true,type:'module',dependencies:{'tasty-text':`file:./${archive}`,'@mdx-js/mdx':'^3.1.1',react:'^19.0.0','react-dom':'^19.0.0'}}));
  run(npm, ['install', '--ignore-scripts', '--no-audit', '--no-fund'], directory);
  writeFileSync(join(directory, 'smoke.mjs'), `
import assert from 'node:assert/strict';
import {statSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import * as root from 'tasty-text';
const {preloadLucideIcons,LucideIcon,registerIcons}=root;
import * as mdxEntry from 'tasty-text/mdx';
import {evaluate} from '@mdx-js/mdx';
import {tastyVariablePlugins} from 'tasty-text/mdx-variables';
import * as runtime from 'react/jsx-runtime';
import {TastyText,tastyComponents,ArtText,MixedType,Sticker,TypeComposition,TypeLine,TypeRun,TypeSlot} from 'tasty-text/mdx';
import {extractMetadata} from 'tasty-text/server';
for(const [name,value] of Object.entries(mdxEntry))assert.equal(root[name],value,'root entry re-exports '+name+' from tasty-text/mdx');
assert.equal(root.compileDocument,undefined,'the restricted-document pipeline was removed in 0.3');
await assert.rejects(import('tasty-text/legacy'),'tasty-text/legacy is not exported');
assert.equal(extractMetadata('<title>Packaged server</title>','https://example.com').title,'Packaged server');
assert.match(renderToStaticMarkup(React.createElement(ArtText,null,React.createElement(MixedType,null,'ANYTHING',React.createElement(Sticker,{kind:'globe'})))),/tasty-mixed-letter/);
const typeHTML=renderToStaticMarkup(React.createElement(TypeComposition,{as:'h1',variants:{display:{font:'spectral',advance:.8}}},React.createElement(TypeLine,{fit:true},React.createElement(TypeRun,{variant:'display'},'A'),React.createElement(TypeSlot,{width:.2}))));
assert.match(typeHTML,/tasty-type-line/);assert.match(typeHTML,/tasty-face-spectral/);assert.match(typeHTML,/width:0.8em/);
const mdxSource="import {Line, Status} from 'tasty-text/mdx'\\n\\nexport const points = [1, 2, 3]\\n\\nVisits <Line values={points}>grew</Line>. Work is <Status status=\\\"success\\\">done</Status>.";
const {default:MDXContent}=await evaluate(mdxSource,{...runtime,baseUrl:import.meta.url});
const mdxHTML=renderToStaticMarkup(React.createElement(TastyText,{layout:'optimized'},React.createElement(MDXContent,{components:tastyComponents})));
assert.match(mdxHTML,/tasty-sparkline-chart/);
assert.match(mdxHTML,/tasty-badge-success/);
assert.match(mdxHTML,/data-layout="optimized"/);
const reactiveSource='Reading plan\\n\\nconst initial = 30;\\n\\n<Slider name="minutes" label="Minutes" defaultValue={initial} />\\n\\nWeekly {minutes * 7} pages.';
const {default:ReactiveContent}=await evaluate(reactiveSource,{...runtime,...tastyVariablePlugins});
const reactiveHTML=renderToStaticMarkup(React.createElement(TastyText,{},React.createElement(ReactiveContent,{components:tastyComponents})));
assert.match(reactiveHTML.replace(/<[^>]*>/g,''),/Weekly 210 pages/);
const md=async(source,props={})=>{const {default:Content}=await evaluate(source,{...runtime,baseUrl:import.meta.url});return renderToStaticMarkup(React.createElement(TastyText,props,React.createElement(Content,{components:tastyComponents})));};
assert.match(await md('The result is <Value value={0.72} format="percent" precision={0} />.',{locale:'en-AU'}),/72%/);
assert.ok(statSync(fileURLToPath(import.meta.resolve('tasty-text/styles.css'))).size>100);
const stylesheetURL=import.meta.resolve('tasty-text/styles.css');
const fontCSS=readFileSync(new URL('./fonts.css',stylesheetURL),'utf8');
const fontManifest=JSON.parse(readFileSync(new URL('./fonts/manifest.json',stylesheetURL),'utf8'));
for(const family of fontManifest.fonts) {
 assert.ok(readFileSync(new URL('./fonts/'+family.licenseFile,stylesheetURL),'utf8').length>500);
 for(const face of family.faces) {
  const bytes=readFileSync(new URL('./fonts/'+face.file,stylesheetURL));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),face.sha256);
  assert.ok(fontCSS.includes("./fonts/"+face.file));
 }
}
registerIcons('app', { Mark: () => React.createElement('svg', {'data-app-icon':'mark'}) });
assert.match(renderToStaticMarkup(React.createElement(root.Icon,{name:'app/Mark'},'Custom')),/data-app-icon/);
await preloadLucideIcons(['heart','telescope']);
assert.ok(renderToStaticMarkup(React.createElement(LucideIcon,{name:'heart'})).includes('lucide-heart'));
const iconHTML=await md('Ready: <Icon kind="lucide" name="telescope" color="green">approved</Icon>; <Status status="success">done</Status> with <Text color="red">emphasis</Text>.');
assert.match(iconHTML,/lucide-telescope/);
assert.match(iconHTML,/tasty-badge-success/);
assert.match(iconHTML,/tasty-color-red/);
const chartHTML=await md('See <Line values={[2,4]} domain={[1,5]} unit="items">the trend</Line> and <Line values="1,2,null,4">a gap</Line>.',{language:'zh'});
assert.doesNotMatch(chartHTML,/aria-haspopup="dialog"|<dialog/);
assert.match(chartHTML,/tabindex="0"/);
assert.match(chartHTML,/tasty-sparkline-chart/);
assert.match(chartHTML,/missing/);
const mediaHTML=await md('See <Image src="/picture.png" alt="An original illustration">the image</Image> and <Pie value={3} total={4}>three of four</Pie>.',{layout:'balanced'});
assert.match(mediaHTML,/tasty-pie-chart/);
assert.match(mediaHTML,/tasty-media-trigger/);
assert.doesNotMatch(mediaHTML,/<img /);
assert.match(mediaHTML,/data-layout="balanced"/);
const audioHTML=await md('Hear <Audio src="/chime.mp3" start={2} end={3.7}>the ending</Audio>.');
assert.match(audioHTML,/Play audio: the ending/);
assert.doesNotMatch(audioHTML,/<audio[^>]*src=/);
console.log('Independent packed consumer passed: ESM, React SSR, MDX components, sliders, icons, fonts and public CSS.');
`);
  process.stdout.write(run(process.execPath, ['smoke.mjs'], directory));
} finally {
  rmSync(directory, {recursive:true,force:true});
}
