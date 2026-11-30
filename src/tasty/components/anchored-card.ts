import {useEffect,useState,type RefObject} from 'react';

/** Place a preview card below (or above) its inline anchor inside the visual viewport;
 * dismiss it on outside pointer or Escape. Shared by Link and Wikipedia previews. */
export function useAnchoredCard(open:boolean,anchor:RefObject<HTMLElement|null>,card:RefObject<HTMLElement|null>,close:()=>void,options:{focusFirstLink?:boolean}={}){
 const [position,setPosition]=useState({left:12,top:12});
 useEffect(()=>{
  if(!open)return;
  const place=()=>{
   const a=anchor.current?.getBoundingClientRect(),c=card.current;if(!a||!c)return;
   const vv=window.visualViewport,left=vv?.offsetLeft||0,top=vv?.offsetTop||0,w=vv?.width||innerWidth,h=vv?.height||innerHeight;
   c.style.maxWidth=`${Math.max(1,w-24)}px`;c.style.maxHeight=`${Math.max(1,h-24)}px`;
   setPosition({left:Math.max(left+12,Math.min(a.left,left+w-c.offsetWidth-12)),top:a.bottom+c.offsetHeight+8<top+h-12?a.bottom+8:Math.max(top+12,Math.min(top+h-c.offsetHeight-12,a.top-c.offsetHeight-8))});
  };
  place();const observer=new ResizeObserver(place);if(card.current)observer.observe(card.current);
  const outside=(e:PointerEvent)=>{if(!card.current?.contains(e.target as Node)&&!anchor.current?.contains(e.target as Node))close();};
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){close();anchor.current?.focus();}};
  window.addEventListener('resize',place);window.addEventListener('scroll',place,true);window.visualViewport?.addEventListener('resize',place);
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);
  if(options.focusFirstLink)card.current?.querySelector<HTMLAnchorElement>('a')?.focus({preventScroll:true});
  return()=>{observer.disconnect();window.removeEventListener('resize',place);window.removeEventListener('scroll',place,true);window.visualViewport?.removeEventListener('resize',place);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key);};
 },[open]);
 return position;
}
