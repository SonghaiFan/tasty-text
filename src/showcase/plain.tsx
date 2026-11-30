import {useEffect,useState,type ReactNode} from 'react';
import {tastyComponents,Value} from '../tasty/mdx';
import {compileMdx} from '../shared/compile-mdx';

/** Plain reading: every Tasty component keeps only its words (Value keeps its formatted number). */
const words=({children}:{children?:ReactNode})=><>{children}</>;
const plainComponents=Object.fromEntries(Object.keys(tastyComponents).filter(key=>!['p','a','Paragraph','VariableScope','Variable','Slider'].includes(key)).map(key=>[key,words]));
Object.assign(plainComponents,{Value,a:({children}:{children?:ReactNode})=><>{children}</>,Sticker:()=>null,Icon:words});

export function PlainMdx({source}:{source:string}){
 const [Content,setContent]=useState<Awaited<ReturnType<typeof compileMdx>>|null>(null);
 useEffect(()=>{let cancelled=false;void compileMdx(source).then(result=>{if(!cancelled)setContent(()=>result);});return()=>{cancelled=true;};},[source]);
 return Content?<Content components={{...tastyComponents,...plainComponents}}/>:null;
}

/** Block-level text of a rendered story, one blank line between blocks. */
export function blockText(root:HTMLElement){
 return [...root.querySelectorAll('h1,h2,h3,h4,p,li,blockquote')].filter(el=>!el.parentElement?.closest('p,li,blockquote')).map(el=>el.textContent?.replace(/\s+/g,' ').trim()).filter(Boolean).join('\n\n');
}
