'use client';
import {createContext,useContext,useEffect,useRef,type CSSProperties,type HTMLAttributes,type ReactNode} from 'react';
import {tastyFontClass,type TastyFont} from './fonts.js';

/** Numeric spacing is in em; size is a multiplier; rotations are degrees. */
export interface TypeStyle {
 font?:TastyFont;
 fontFamily?:string;
 weight?:CSSProperties['fontWeight'];
 italic?:boolean;
 size?:number;
 tracking?:number;
 /** Reserved width, independent of visible ink. Useful for overlapping swashes. */
 advance?:number;
 /** Space before this run. Negative values tighten the preceding pair. */
 kern?:number;
 scale?:number|readonly [number,number];
 offset?:readonly [number,number];
 rotate?:number;
 features?:Readonly<Record<string,number|boolean>>;
 axes?:Readonly<Record<string,number>>;
}
export interface TypeCompositionProps extends HTMLAttributes<HTMLElement> {
 as?:'div'|'h1'|'h2'|'h3'|'p';
 font?:TastyFont;
 fontFamily?:string;
 weight?:CSSProperties['fontWeight'];
 /** Reusable run styles; a run's explicit props override its named variant. */
 variants?:Readonly<Record<string,TypeStyle>>;
}
const Variants=createContext<Readonly<Record<string,TypeStyle>>>({});
export function TypeComposition({as:Tag='div',font,fontFamily,weight,variants={},className,style,children,...props}:TypeCompositionProps){
 return <Variants.Provider value={variants}><Tag {...props} className={['tasty-type-composition',tastyFontClass(font),className].filter(Boolean).join(' ')} style={{fontFamily,fontWeight:weight,...style}}>{children}</Tag></Variants.Provider>;
}
export interface TypeLineProps extends HTMLAttributes<HTMLSpanElement> {
 /** Fit the complete line to its container without changing relative spacing. */
 fit?:boolean;
 gap?:number;
 /** Fitted line advance; below 1 tucks the next line closer. */
 leading?:number;
 align?:'left'|'center'|'right';
}
export function TypeLine({fit=false,gap=0,leading=1,align='left',className,style,children,...props}:TypeLineProps){
 if(!Number.isFinite(gap)||!Number.isFinite(leading)||leading<=0)throw new Error('TypeLine requires finite gap and positive leading.');
 const shell=useRef<HTMLSpanElement>(null),track=useRef<HTMLSpanElement>(null);
 useEffect(()=>{
  const outer=shell.current,inner=track.current;if(!fit||!outer||!inner)return;
  let disposed=false;
  const measure=()=>{
   if(disposed)return;
   const css=getComputedStyle(outer),width=outer.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight),natural=inner.offsetWidth;
   if(width<=0||natural<=0)return;
   const scale=width/natural;
   outer.style.setProperty('--tasty-type-height',`${inner.offsetHeight*scale*leading}px`);
   inner.style.setProperty('--tasty-type-scale',String(scale));
  };
  measure();const observer=new ResizeObserver(measure);observer.observe(outer);observer.observe(inner);
  document.fonts?.ready.then(measure);document.fonts?.addEventListener('loadingdone',measure);
  return()=>{disposed=true;observer.disconnect();document.fonts?.removeEventListener('loadingdone',measure);outer.style.removeProperty('--tasty-type-height');inner.style.removeProperty('--tasty-type-scale');};
 },[fit,leading]);
 return <span {...props} ref={shell} className={['tasty-type-line',className].filter(Boolean).join(' ')} data-fit={fit||undefined} style={{textAlign:align,...style}}><span ref={track} className="tasty-type-track" style={{columnGap:`${gap}em`}}>{children}</span></span>;
}
export interface TypeRunProps extends Omit<HTMLAttributes<HTMLSpanElement>,'children'>,TypeStyle {
 children:ReactNode;
 variant?:string;
}
function settings(values:TypeStyle['features']|TypeStyle['axes']):string|undefined{
 if(!values)return undefined;
 return Object.entries(values).map(([tag,value])=>{
  if(!/^[a-zA-Z0-9]{4}$/.test(tag)||typeof value==='number'&&!Number.isFinite(value))throw new Error('Typography settings require a four-character OpenType tag and a finite value.');
  return `"${tag}" ${Number(value)}`;
 }).join(', ')||undefined;
}
export function TypeRun({children,variant,font,fontFamily,weight,italic,size,tracking,advance,kern,scale,offset,rotate,features,axes,className,style,...props}:TypeRunProps){
 const variants=useContext(Variants);
 if(variant&&!Object.hasOwn(variants,variant))throw new Error(`Unknown typography variant: ${variant}`);
 const explicit={font,fontFamily,weight,italic,size,tracking,advance,kern,scale,offset,rotate,features,axes};
 const resolved={...variants[variant||''],...Object.fromEntries(Object.entries(explicit).filter(([,value])=>value!==undefined))} as TypeStyle;
 if(font!==undefined&&fontFamily===undefined)delete resolved.fontFamily;
 for(const value of [resolved.size,resolved.tracking,resolved.advance,resolved.kern,resolved.rotate,...(resolved.offset||[]),...(Array.isArray(resolved.scale)?resolved.scale:[resolved.scale])])if(value!==undefined&&!Number.isFinite(value))throw new Error('Typography geometry must be finite.');
 if(resolved.size!==undefined&&resolved.size<=0||resolved.advance!==undefined&&resolved.advance<0)throw new Error('Typography size must be positive and advance non-negative.');
 const factor=resolved.scale??1,[sx,sy]=typeof factor==='number'?[factor,factor]:factor,[x,y]=resolved.offset??[0,0];
 const inner:CSSProperties={fontFamily:resolved.fontFamily,fontWeight:resolved.weight,fontStyle:resolved.italic===undefined?undefined:resolved.italic?'italic':'normal',fontSize:resolved.size===undefined?undefined:`${resolved.size}em`,letterSpacing:resolved.tracking===undefined?undefined:`${resolved.tracking}em`,fontFeatureSettings:settings(resolved.features),fontVariationSettings:settings(resolved.axes),transform:`translate(${x}em, ${y}em) rotate(${resolved.rotate??0}deg) scale(${sx}, ${sy})`};
 return <span {...props} className={['tasty-type-run',className].filter(Boolean).join(' ')} style={{width:resolved.advance===undefined?undefined:`${resolved.advance}em`,marginInlineStart:resolved.kern===undefined?undefined:`${resolved.kern}em`,...style}}><span className={['tasty-type-ink',tastyFontClass(resolved.font)].filter(Boolean).join(' ')} style={inner}>{children}</span></span>;
}
export interface TypeSlotProps extends HTMLAttributes<HTMLSpanElement> {
 width:number;
 height?:number;
 offset?:readonly [number,number];
}
/** An image or ornament in the line's flow; decorative by default. */
export function TypeSlot({width,height=1,offset=[0,0],className,style,children,...props}:TypeSlotProps){
 if(![width,height,...offset].every(Number.isFinite)||width<0||height<0)throw new Error('TypeSlot requires finite, non-negative dimensions.');
 return <span aria-hidden="true" {...props} className={['tasty-type-slot',className].filter(Boolean).join(' ')} style={{width:`${width}em`,height:`${height}em`,transform:`translate(${offset[0]}em, ${offset[1]}em)`,...style}}>{children}</span>;
}
