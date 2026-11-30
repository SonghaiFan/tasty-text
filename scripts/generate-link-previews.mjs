import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fetchLinkMetadata} from '../server/link-preview.mjs';
const output=new URL('../public/link-previews.json',import.meta.url);
let snapshots={};try{snapshots=JSON.parse(await readFile(output,'utf8'));}catch{}
const sources=await Promise.all(['../examples/apollo-story/Story.mdx','../src/showcase/main.tsx','../src/playground/examples.ts','../src/shared/typography-example.ts'].map(path=>readFile(new URL(path,import.meta.url),'utf8')));
const urls=[...new Set(sources.flatMap(source=>[...source.matchAll(/https?:\/\/[^\s"<>)}]+/g)].map(match=>match[0])))];
const next={};
for(let start=0;start<urls.length;start+=3){
 await Promise.all(urls.slice(start,start+3).map(async url=>{
  try{next[url]=await fetchLinkMetadata(url);console.log(`Preview: ${url}`);}catch{if(snapshots[url])next[url]=snapshots[url];console.warn(`Preview unavailable; ${snapshots[url]?'retained saved metadata':'link fallback'}: ${url}`);}
 }));
}
await mkdir(new URL('../public/',import.meta.url),{recursive:true});await writeFile(output,JSON.stringify(next,null,2)+'\n');
