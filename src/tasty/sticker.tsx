'use client';
import type {CSSProperties,HTMLAttributes} from 'react';
import {LucideIcon,iconStatus} from './icons.js';
import {PosterGlobe,PosterStar} from './art-stickers.js';
export interface StickerProps extends Omit<HTMLAttributes<HTMLSpanElement>,'children'> {
 /** Same Lucide kebab-case name as Icon, e.g. heart. */
 name?:string;
 kind?:'globe'|'sparkles';
 src?:string;
 alt?:string;
 size?:CSSProperties['width'];
 /** Visual [x, y] offset in em; preserves the original inline space. */
 offset?:readonly [number,number];
 /** Rotation in degrees around the sticker center. */
 rotate?:number;
}
/** An inline decoration: insert it anywhere text can contain a span. */
export function Sticker({name,kind='globe',src,alt='',size='1em',offset=[0,0],rotate=0,className,style,...props}:StickerProps){
 if(name&&iconStatus(name)==='unknown')throw new Error(`Unknown Lucide icon: ${name}`);
 return <span role={alt?'img':undefined} aria-label={alt||undefined} aria-hidden={alt?undefined:true} {...props} className={['tasty-sticker',className].filter(Boolean).join(' ')} style={{width:size,height:size,rotate:`${rotate}deg`,translate:`${offset[0]}em ${offset[1]}em`,...style}}>
  {src?<img src={src} alt=""/>:name?<LucideIcon name={name} size="100%" aria-hidden="true"/>:kind==='globe'?<PosterGlobe/>:<PosterStar className="poster-star"/>}
 </span>;
}
