import {useEffect,useId,useRef,useState,type AnchorHTMLAttributes} from 'react';
import {createPortal} from 'react-dom';
import {ReferenceIcon} from './components/reference-icon.js';
import {useOverlayOwner} from './components/overlay.js';
import {useAnchoredCard} from './components/anchored-card.js';
import {fetchLinkPreview,useLinkPreviewOptions,type LinkMetadata} from './link-preview.js';
import {safeLink} from './registry.js';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
 /** Optional fallback if page metadata is unavailable. */
 summary?:string;
 preview?:boolean;
 uiLanguage?:'en'|'zh';
}
/** HTTP links preview on ordinary activation; native modifier clicks still navigate. */
export function Link({children,href,title,summary,preview=true,uiLanguage='en',className,onClick,download,...props}:LinkProps){
 const [open,setOpen]=useState(false);
 const anchor=useRef<HTMLAnchorElement>(null),card=useRef<HTMLDivElement>(null),id=useId(),zh=uiLanguage==='zh';
 const options=useLinkPreviewOptions();
 const [metadata,setMetadata]=useState<LinkMetadata>(),[status,setStatus]=useState<'loading'|'ready'|'error'>('loading'),[imageFailed,setImageFailed]=useState(false);
 const close=()=>setOpen(false),claim=useOverlayOwner(close);
 const position=useAnchoredCard(open,anchor,card,close,{focusFirstLink:true});
 let hostname='';try{hostname=new URL(href||'').hostname;}catch{/* Keep malformed destinations as ordinary links. */}
 const enabled=!!hostname&&preview&&!!href&&/^https?:\/\//i.test(href)&&download===undefined;
 useEffect(close,[href]);
 useEffect(()=>{
  if(!open||!enabled||!href)return;
  const controller=new AbortController();setMetadata(undefined);setStatus('loading');setImageFailed(false);
  fetchLinkPreview(href,options,controller.signal).then(value=>{if(!controller.signal.aborted){setMetadata(value);setStatus('ready');}},()=>{if(!controller.signal.aborted)setStatus('error');});
  return()=>controller.abort();
 },[open,enabled,href,options.endpoint,options.snapshotUrl]);
 if(href&&!safeLink(href))throw new Error('Link: unsupported URL.');
 return <><a {...props} ref={anchor} href={href} title={title} download={download} className={['tasty-reference',className].filter(Boolean).join(' ')} aria-expanded={enabled?open:undefined} aria-controls={open?id:undefined} onClick={event=>{
  onClick?.(event);if(event.defaultPrevented||!enabled||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();if(!open)claim();setOpen(!open);
 }}><ReferenceIcon kind="link"/>{children}</a>{open&&enabled&&typeof document!=='undefined'&&createPortal(<div ref={card} id={id} role="region" aria-label={zh?'链接预览':'Link preview'} className="tasty-wikipedia-card tasty-link-card" style={position}>
  <div className="tasty-wikipedia-copy"><strong>{metadata?.title||anchor.current?.textContent||title||href}</strong><small>{metadata?.siteName||hostname}</small>{(metadata?.description||summary||title)&&<p>{metadata?.description||summary||title}</p>}{status==='loading'&&<p role="status">{zh?'正在加载预览…':'Loading preview…'}</p>}{status==='error'&&<small role="status">{zh?'无法获取网页预览。':'Page preview unavailable.'}</small>}<p className="tasty-link-url">{href}</p><a href={href} target="_blank" rel="noreferrer">{zh?'打开网站 ↗':'Open website ↗'}</a>{metadata&&<small>{zh?'来自网页的预览':'Preview from webpage'}</small>}{!metadata&&(summary||title)&&<small>{zh?'作者提供的说明':'Author-provided context'}</small>}<button type="button" className="tasty-preview-close" aria-label={zh?'关闭预览':'Close preview'} onClick={()=>{close();anchor.current?.focus();}}>×</button></div>
 {metadata?.image&&!imageFailed&&<img src={metadata.image} alt={metadata.imageAlt||''} referrerPolicy="no-referrer" onError={()=>setImageFailed(true)}/>}
 </div>,document.body)}</>;
}
