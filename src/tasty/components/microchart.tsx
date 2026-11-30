import {useOverlayOwner} from './overlay.js';
import {useEffect,useLayoutEffect,useId,useRef,useState,type ReactNode,type PointerEvent,type KeyboardEvent} from 'react';
import {createPortal} from 'react-dom';
import type {SeriesRecord} from '../schema.js';
import {regionAt} from '../sparkline-adapter.js';
import {TONED_COLORS} from '../registry.js';

/** Hover/focus details stay outside the line box. Touch selects a region, never a modal. */
export function Microchart({series,bars,width,interactive=true,label,children,tooltip,region,onActiveChange}:{series:SeriesRecord;bars:boolean;width:number;interactive?:boolean;label:string;children:(active:number|null)=>ReactNode;tooltip?:(index:number)=>ReactNode;region?:(x:number,y:number)=>number|null;onActiveChange?:(index:number|null)=>void}){
 const id=useId(),root=useRef<HTMLSpanElement>(null),tipRef=useRef<HTMLSpanElement>(null);
 const [active,setActive]=useState<number|null>(null),[position,setPosition]=useState({left:0,top:0});
 useEffect(()=>{const dismiss=()=>setActive(null);const outside=(event:globalThis.PointerEvent)=>{if(!root.current?.contains(event.target as Node))dismiss();};document.addEventListener('pointerdown',outside);window.addEventListener('scroll',dismiss,true);window.addEventListener('resize',dismiss);return()=>{document.removeEventListener('pointerdown',outside);window.removeEventListener('scroll',dismiss,true);window.removeEventListener('resize',dismiss);};},[]);
 useLayoutEffect(()=>{if(active===null)return;const svg=root.current?.querySelector('svg');if(svg&&tipRef.current){const style=getComputedStyle(svg);for(const key of TONED_COLORS)tipRef.current.style.setProperty(`--tasty-${key}`,style.getPropertyValue(`--tasty-${key}`));tipRef.current.style.setProperty('--tasty-swatch-default',style.color);}const r=svg?.getBoundingClientRect(),t=tipRef.current?.getBoundingClientRect();if(r&&t)setPosition({left:Math.max(8,Math.min(r.left,window.innerWidth-t.width-8)),top:r.bottom+8+t.height<=window.innerHeight?r.bottom+8:Math.max(8,r.top-t.height-8)});},[active]);
 useEffect(()=>{onActiveChange?.(active);},[active,onActiveChange]);
 const claim=useOverlayOwner(()=>setActive(null));
 const choose=(index:number|null)=>{if(interactive){if(index!==null)claim();setActive(index);}};
 const move=(event:PointerEvent)=>{const r=root.current?.querySelector('svg')?.getBoundingClientRect();if(r){const x=(event.clientX-r.left)/r.width*width,y=(event.clientY-r.top)/r.height;choose(region?region(x,y):regionAt(x,width,series.values.length,bars));}};
 const keys=(event:KeyboardEvent)=>{
  if(event.key==='Escape'){event.preventDefault();event.stopPropagation();choose(null);return;}
  if(!['ArrowLeft','ArrowRight','Home','End','Enter',' '].includes(event.key))return;
  event.preventDefault();const last=series.values.length-1;
  choose(event.key==='Home'?0:event.key==='End'?last:event.key==='Enter'||event.key===' '?active===null?0:null:Math.max(0,Math.min(last,(active??0)+(event.key==='ArrowLeft'?-1:1))));
 };
 const tip=!interactive||active===null?null:tooltip?tooltip(active):`${series.labels[active]} · ${series.values[active]===null?'—':`${series.values[active]} ${series.unit}`}`;
 return <span ref={root} className="tasty-microchart" onPointerMove={move} onPointerDown={move} onPointerLeave={event=>{if(event.pointerType!=='touch')choose(null);}}>
  {interactive?<span tabIndex={0} className="tasty-chart-trigger" role="group" aria-label={label} aria-describedby={active===null?undefined:id} onFocus={()=>choose(0)} onBlur={()=>choose(null)} onKeyDown={keys}>{children(active)}</span>:children(null)}
  {tip&&typeof document!=='undefined'&&createPortal(<span ref={tipRef} id={id} role="tooltip" className="tasty-chart-tooltip" style={position}>{tip}</span>,document.body)}
 </span>;
}
