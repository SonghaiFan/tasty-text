'use client';
import {Children,Fragment,cloneElement,isValidElement,type HTMLAttributes,type ReactNode} from 'react';
import {tastyFontClass,type TastyFont} from './fonts.js';
export interface MixedTypeProps extends HTMLAttributes<HTMLSpanElement> {
 /** Case-sensitive letters to replace. Omit for the curated letter selection. */
 letters?:string;
 /** Bundled font; defaults to grand-hotel. */
 font?:TastyFont;
 /** Custom CSS font family, loaded by the consumer. Overrides font. */
 fontFamily?:string;
}
/** Substitute selected glyphs, preserving normal inline flow. */
export function MixedType({children,letters,font='grand-hotel',fontFamily,className,...props}:MixedTypeProps){
 let position=0;
 const selected=letters===undefined?null:new Set(Array.from(letters));
 function mix(nodes:ReactNode):ReactNode {
  return Children.map(nodes,node=>{
   if(typeof node==='string'||typeof node==='number'){
    return Array.from(String(node)).map((letter,index)=>{
     const replace=(selected?selected.has(letter):/[AEHIMNO]/.test(letter)&&position++%3!==0);
     return replace?<span key={index} className={['tasty-mixed-letter',tastyFontClass(font)].filter(Boolean).join(' ')} style={{fontFamily}}>{letter}</span>:letter;
    });
   }
   // Custom components (including stickers) own their content and stay opaque.
   if(isValidElement<{children?:ReactNode}>(node)&&(typeof node.type==='string'||node.type===Fragment)){
    return cloneElement(node,{},mix(node.props.children));
   }
   return node;
  });
 }
 return <span {...props} className={['tasty-mixed-type',className].filter(Boolean).join(' ')}>{mix(children)}</span>;
}
