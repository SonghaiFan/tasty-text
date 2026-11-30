import {useEffect,useRef} from 'react';
/** Coordinate transient reading overlays without coupling their rendering. */
export function useOverlayOwner(dismiss:()=>void) {
 const owner=useRef({}),latest=useRef(dismiss);latest.current=dismiss;
 useEffect(()=>{const listener=(event:Event)=>{if((event as CustomEvent).detail!==owner.current)latest.current();};document.addEventListener('tasty:reading-overlay',listener);return()=>document.removeEventListener('tasty:reading-overlay',listener);},[]);
 return ()=>document.dispatchEvent(new CustomEvent('tasty:reading-overlay',{detail:owner.current}));
}
