import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {TastyText,Text,TASTY_FONTS} from '../src/tasty/mdx';
import {mdxHtml} from './helpers';

describe('built-in fonts',()=>{
 for(const {id} of TASTY_FONTS) it(`renders ${id} from MDX and JSX`,async()=>{
  const data=await mdxHtml(`Prose <Text face="${id}">voice</Text>.`,{font:id});
  const mdx=renderToStaticMarkup(<TastyText font={id}><Text face={id}>voice</Text></TastyText>);
  for(const html of [data,mdx]){
   expect(html).toContain('voice');
   if(id!=='body') expect(html.match(new RegExp(`tasty-face-${id}`, 'g'))).toHaveLength(2);
   else expect(html).not.toContain('tasty-face-');
  }
 });
 it('rejects unknown font names in authored MDX',async()=>{
  await expect(mdxHtml('Prose <Text face="unknown">voice</Text>.')).rejects.toThrow('built-in Tasty Text font');
 });
});


describe('font asset integrity',()=>{
 const base=new URL('../src/tasty/',import.meta.url);
 const manifest=JSON.parse(readFileSync(new URL('fonts/manifest.json',base),'utf8'));
 const css=readFileSync(new URL('fonts.css',base),'utf8');
 const assetNames=new Set(readdirSync(new URL('fonts/',base)));
 it('ships matching binaries, license notices, and unique face descriptors',()=>{
  expect(manifest.fonts.map((f:{id:string})=>f.id)).toEqual(['geist','geist-mono','bebas-neue','grand-hotel','spectral','allo','inter','goeist','goeist-mono','goeist-serif','caveat']);
  expect([...assetNames].sort()).toEqual([...new Set(['manifest.json',...manifest.fonts.flatMap((f:{licenseFile:string;faces:{file:string}[]})=>[f.licenseFile,...f.faces.map(face=>face.file)])])].sort());
  expect(TASTY_FONTS.filter(f=>f.category!=='system').map(f=>f.id).sort()).toEqual(manifest.fonts.map((f:{id:string})=>f.id).sort());
  for(const family of manifest.fonts){
   const descriptors=new Set<string>();
   expect(assetNames.has(family.licenseFile),family.licenseFile+' exact filename').toBe(true);
   expect(readFileSync(new URL('fonts/'+family.licenseFile,base),'utf8').length).toBeGreaterThan(500);
   for(const face of family.faces){
    expect(assetNames.has(face.file),face.file+' exact filename').toBe(true);
    const bytes=readFileSync(new URL('fonts/'+face.file,base));
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(face.sha256);
    expect(css).toContain("./fonts/"+face.file);
    const descriptor=face.weight+':'+face.style+':'+(face.stretch??'normal');
    expect(descriptors.has(descriptor),family.id+' '+descriptor).toBe(false);
    descriptors.add(descriptor);
   }
  }
 });
});
