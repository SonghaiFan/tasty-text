import {describe,it,expect} from 'vitest';
import {readFileSync,existsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';

/** Modules a bundler must keep for an entry: static `import` statements, transitively.
 * Re-exports (`export … from`) are tree-shaken when unused, so they are not followed. */
function eagerGraph(entry:string){
 const seen=new Set<string>();
 const visit=(file:string)=>{
  if(seen.has(file))return;seen.add(file);
  const source=readFileSync(file,'utf8');
  for(const [,spec] of source.matchAll(/^\s*import\s+(?!type\b)[^'"]*?from\s*['"](\.[^'"]+)['"]/gm)){
   const base=resolve(dirname(file),spec.replace(/\.js$/,''));
   const target=['.ts','.tsx'].map(ext=>base+ext).find(existsSync);
   if(target)visit(target);
  }
 };
 visit(resolve(entry));
 return [...seen].map(file=>file.slice(file.indexOf('src/tasty/')));
}

describe('icon catalogs stay out of component bundles',()=>{
 it.each(['src/tasty/mdx.tsx','src/tasty/render.tsx'])('%s does not eagerly import a generated name catalog',entry=>{
  const graph=eagerGraph(entry);
  expect(graph).toContain('src/tasty/react-icons.tsx');
  expect(graph.filter(file=>/react-icons-names|lucide-names|lucide-catalog/.test(file))).toEqual([]);
 });
});
