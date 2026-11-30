import {useOverlayOwner} from './components/overlay.js';
import {ReferenceIcon} from './components/reference-icon.js';
import {useAnchoredCard} from './components/anchored-card.js';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { MediaProps } from './media.js';

/** A portable, explicitly retrieved or author-supplied snapshot; never fetches or injects article HTML. */
export function Wikipedia({enrichment,children,uiLanguage='en'}:MediaProps){
 const [open,setOpen]=useState(false),[imageFailed,setImageFailed]=useState(false);
 const anchor=useRef<HTMLButtonElement>(null),card=useRef<HTMLDivElement>(null),id=useId(),zh=uiLanguage==='zh';
 const close=()=>setOpen(false);
 const claim=useOverlayOwner(close);
 const position=useAnchoredCard(open,anchor,card,close);
 useEffect(()=>{setImageFailed(false);close();},[enrichment.props.image,enrichment.props.url]);
 return <><button ref={anchor} type="button" className="tasty-wikipedia-trigger tasty-reference" aria-expanded={open} aria-controls={open?id:undefined} onClick={()=>{if(!open)claim();setOpen(!open);}}><ReferenceIcon kind="wiki"/>{children}</button>{open&&typeof document!=='undefined'&&createPortal(<div ref={card} id={id} className="tasty-wikipedia-card" role="region" aria-label={zh?'维基百科预览':'Wikipedia preview'} style={position}>
 <div className="tasty-wikipedia-copy"><strong>{enrichment.props.title||enrichment.anchor}</strong><p>{enrichment.props.summary}</p><a href={String(enrichment.props.url)} target="_blank" rel="noreferrer">{zh?'维基百科 · 阅读词条 ↗':'Wikipedia · Read article ↗'}</a><small>{enrichment.props.fetchedAt?`${zh?'获取于':'Retrieved'} ${String(enrichment.props.fetchedAt).slice(0,10)} · `:''}{['wikipedia','edited'].includes(String(enrichment.props.attribution))?<><a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>{enrichment.props.attribution==='edited'?(zh?' · 作者已编辑':' · Edited by author'):null}</>:(zh?'作者提供的摘要':'Author-supplied summary')}{enrichment.props.imageSource&&<> · <a href={String(enrichment.props.imageSource)} target="_blank" rel="noreferrer">{zh?'图片来源':'Image credits'}</a></>}</small><button type="button" className="tasty-preview-close" onClick={()=>{close();anchor.current?.focus();}} aria-label={zh?'关闭预览':'Close preview'}>×</button></div>
 {enrichment.props.image&&!imageFailed&&<img src={String(enrichment.props.image)} alt={String(enrichment.props.title||enrichment.anchor)} onError={()=>setImageFailed(true)}/>}</div>,document.body)}</>;
}
