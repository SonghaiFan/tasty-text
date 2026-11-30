import {ReferenceIcon} from './reference-icon.js';
import {useEffect,useId,useLayoutEffect,useRef,useState,type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import type {ResolvedEnrichment} from '../schema.js';
import {useOverlayOwner} from './overlay.js';

/** A definition is a reading overlay, never an extra run of paragraph text. */
export function Term({enrichment,children,uiLanguage='en'}:{enrichment:ResolvedEnrichment;children?:ReactNode;uiLanguage?:'en'|'zh'}) {
 const id=useId(),trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLDivElement>(null);
 const [open,setOpen]=useState(false),[position,setPosition]=useState({left:0,top:0});
 const claim=useOverlayOwner(()=>setOpen(false));
 const definition=String(enrichment.props.definition??'');
 useLayoutEffect(()=>{
  if(!open)return;
  const place=()=>{const a=trigger.current?.getBoundingClientRect(),p=panel.current?.getBoundingClientRect();if(a&&p)setPosition({left:Math.max(12,Math.min(a.left,innerWidth-p.width-12)),top:a.bottom+8+p.height<=innerHeight-12?a.bottom+8:Math.max(12,a.top-p.height-8)});};
  place();const observer=new ResizeObserver(place);if(panel.current)observer.observe(panel.current);return()=>observer.disconnect();
 },[open,definition]);
 useEffect(()=>{
  if(!open)return;
  const inside=(target:EventTarget|null)=>target instanceof Node&&(trigger.current?.contains(target)||panel.current?.contains(target));
  const outside=(event:Event)=>{if(!inside(event.target))setOpen(false);};
  const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'){event.preventDefault();setOpen(false);if(panel.current?.contains(document.activeElement))trigger.current?.focus({preventScroll:true});}};
  const resize=()=>setOpen(false);
  document.addEventListener('pointerdown',outside);document.addEventListener('focusin',outside);document.addEventListener('keydown',escape);window.addEventListener('scroll',outside,true);window.addEventListener('resize',resize);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('focusin',outside);document.removeEventListener('keydown',escape);window.removeEventListener('scroll',outside,true);window.removeEventListener('resize',resize);};
 },[open]);
 return <span className="tasty-term"><button ref={trigger} type="button" className="tasty-term-button tasty-reference" aria-expanded={open} aria-controls={`${id}-panel`} aria-describedby={`${id}-definition`} onClick={()=>{if(!open)claim();setOpen(!open);}}><ReferenceIcon kind="term"/>{children}</button><span id={`${id}-definition`} className="tasty-term-definition"> ({definition})</span>
 {open&&typeof document!=='undefined'&&createPortal(<div ref={panel} id={`${id}-panel`} role="region" aria-labelledby={`${id}-heading`} className="tasty-term-popover" style={position}>
 <div className="tasty-term-heading"><strong id={`${id}-heading`}>{enrichment.anchor}</strong><button type="button" aria-label={uiLanguage==='zh'?'关闭解释':'Close definition'} onClick={()=>{setOpen(false);trigger.current?.focus({preventScroll:true});}}>×</button></div><p>{definition}</p>
 </div>,document.body)}
 </span>;
}
