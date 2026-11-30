import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Image as ImageIcon, Play, X } from 'lucide-react';
import type { MediaProps } from './media.js';
import { safeMediaUrl } from './registry.js';
import { claimPlayback, releasePlayback } from './media-playback.js';

import { springFlight, type SpringFlight } from './spring.js';

const readingRoots=new WeakMap<HTMLElement,{count:number;existing:boolean}>();

type Mode = 'closed' | 'modal';
export interface MediaRect { left:number; top:number; width:number; height:number }
export function fitMedia(frame: MediaRect, ratio: number, cover: boolean): MediaRect {
  const safeRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 16/9;
  const width = (frame.width/frame.height > safeRatio) === cover ? frame.width : frame.height*safeRatio;
  const height = width/safeRatio;
  return {left:(frame.width-width)/2,top:(frame.height-height)/2,width,height};
}
const rectStyle=(rect:MediaRect)=>({left:`${rect.left}px`,top:`${rect.top}px`,width:`${rect.width}px`,height:`${rect.height}px`});
const rect=(node:Element):MediaRect=>{const r=node.getBoundingClientRect();return {left:r.left,top:r.top,width:r.width,height:r.height};};

/** One dialog, one stage and one img/video for the entire anchor lifetime.
 * Native show/showModal only promote the retained tree; they never replace it.
 */
export function VisualMedia({enrichment,children,uiLanguage='en'}:MediaProps) {
  const [portalRoot,setPortalRoot]=useState<HTMLElement|null>(null);
  const [readyVideoSource,setReadyVideoSource]=useState<string|null>(null);
  const preview=useRef<HTMLDivElement>(null);
  const [mode,setMode]=useState<Mode>('closed'),[activated,setActivated]=useState(false),[error,setError]=useState(false),[revision,setRevision]=useState(0);
  const anchor=useRef<HTMLButtonElement>(null),dialog=useRef<HTMLDialogElement>(null),slot=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),art=useRef<HTMLImageElement|HTMLVideoElement|null>(null),viewport=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const source=anchor.current,root=source?.closest<HTMLElement>('[data-tasty-media-root]')||source?.closest<HTMLElement>('.tasty-document')||source?.parentElement||document.body;
    const entry=readingRoots.get(root)||{count:0,existing:root.classList.contains('tasty-media-reading-root')};
    entry.count++;readingRoots.set(root,entry);root.classList.add('tasty-media-reading-root');setPortalRoot(root);
    return()=>{if(--entry.count===0){if(!entry.existing)root.classList.remove('tasty-media-reading-root');readingRoots.delete(root);}};
  },[]);
  const sourceLabel=useRef<HTMLSpanElement>(null),title=useRef<HTMLSpanElement>(null);
  // Restore React's original parent before unmounting; moving this retained
  // leaf never changes the text node or React's ownership of its children.
  useLayoutEffect(()=>()=>{
    if(sourceLabel.current&&title.current&&title.current.parentNode!==sourceLabel.current)sourceLabel.current.appendChild(title.current);
  },[]);
  const shade=useRef<HTMLDivElement>(null);
  const motion=useRef<SpringFlight|null>(null),generation=useRef(0),shown=useRef<Mode>('closed'),currentMode=useRef<Mode>('closed'),lastTarget=useRef(''),bodyOverflow=useRef<string|null>(null);
  const changeReason=useRef<'measure'|'viewport'|'scroll'>('measure');
  const id=useId(),zh=uiLanguage==='zh',isImage=enrichment.component==='Image';
  const request=useCallback((next:Mode)=>{currentMode.current=next;setMode(next);if(next!=='closed')setActivated(true);},[]);
  const close=useCallback(()=>request('closed'),[request]);
  const [captionVisible,setCaptionVisible]=useState(false);
  const [controlsReady,setControlsReady]=useState(false);
  const captionTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const hideCaption=useCallback(()=>{clearTimeout(captionTimer.current);setCaptionVisible(false);},[]);
  const revealCaption=useCallback(()=>{
    if(currentMode.current!=='modal'||dialog.current?.dataset.moving==='true')return;
    clearTimeout(captionTimer.current);setCaptionVisible(true);
    captionTimer.current=setTimeout(()=>setCaptionVisible(false),3500);
  },[]);
  useEffect(()=>{if(mode==='closed')hideCaption();},[mode,hideCaption]);
  useEffect(()=>()=>clearTimeout(captionTimer.current),[]);
  const restoreBody=useCallback(()=>{if(bodyOverflow.current!==null){document.body.style.overflow=bodyOverflow.current;bodyOverflow.current=null;}},[]);
  useEffect(()=>{
    const preference=matchMedia('(prefers-reduced-motion: reduce)');
    const changed=()=>{changeReason.current='viewport';setRevision(value=>value+1);};
    preference.addEventListener('change',changed);
    const scroll=()=>{if(currentMode.current==='modal'){changeReason.current='scroll';setRevision(value=>value+1);}};
    window.addEventListener('resize',changed);window.addEventListener('scroll',scroll,true);
    window.visualViewport?.addEventListener('resize',changed);window.visualViewport?.addEventListener('scroll',changed);
    const observer=new ResizeObserver(changed);if(viewport.current)observer.observe(viewport.current);
    return()=>{preference.removeEventListener('change',changed);observer.disconnect();window.removeEventListener('resize',changed);window.removeEventListener('scroll',scroll,true);window.visualViewport?.removeEventListener('resize',changed);window.visualViewport?.removeEventListener('scroll',changed);};
  },[request,portalRoot]);
  useEffect(()=>{const retainedArt=art.current,retainedDialog=dialog.current;return()=>{generation.current++;motion.current?.cancel();if(retainedArt instanceof HTMLVideoElement){retainedArt.pause();releasePlayback(retainedArt);}retainedDialog?.close();restoreBody();};},[restoreBody,portalRoot]);
  useLayoutEffect(()=>{
    const shell=dialog.current,frame=stage.current,media=art.current,source=anchor.current,space=viewport.current;
    if(!shell||!frame||!media||!source||!space||!activated)return;
    const ratio=media instanceof HTMLImageElement ? media.naturalWidth/media.naturalHeight : media.videoWidth/media.videoHeight;
    const was=shown.current;
    if(mode==='closed'&&was==='closed')return;
    source.style.setProperty('--tasty-source-ink',getComputedStyle(source.parentElement||source).color);
    // Capture the *painted* frame before cancelling a previous animation.
    const from=was==='closed'?rect(source):rect(frame);
    const labelRect=rect(sourceLabel.current!);
    const fromTitle=rect(title.current!);
    if(mode==='modal'&&title.current!.parentNode===sourceLabel.current){
      const labelStyle=getComputedStyle(title.current!);
      const typography={font:labelStyle.font,letterSpacing:labelStyle.letterSpacing,textShadow:getComputedStyle(source).textShadow};
      Object.assign(sourceLabel.current!.style,{width:`${labelRect.width}px`,height:`${labelRect.height}px`});
      Object.assign(title.current!.style,typography,rectStyle(fromTitle));
      title.current!.classList.add('tasty-media-overlay-title');
      shell.appendChild(title.current!);
    }
    if(mode==='modal')delete source.dataset.titleHome;
    source.dataset.mediaRaised='true';
    const fromRadius=was==='closed'?parseFloat(getComputedStyle(source).borderRadius):parseFloat(getComputedStyle(frame).borderRadius)*(from.width/(frame.offsetWidth||from.width));
    const fromShade=was==='closed'?.58:Number(getComputedStyle(shade.current!).opacity);
    const mediaRect=rect(media);
    const fromArt=was==='closed'?null:{left:mediaRect.left-from.left,top:mediaRect.top-from.top,width:mediaRect.width,height:mediaRect.height};
    const bounds=rect(space),vv=window.visualViewport;
    const left=Math.max(bounds.left,vv?.offsetLeft||0),top=Math.max(bounds.top,vv?.offsetTop||0);
    const right=Math.min(bounds.left+bounds.width,(vv?.offsetLeft||0)+(vv?.width||innerWidth));
    const bottom=Math.min(bounds.top+bounds.height,(vv?.offsetTop||0)+(vv?.height||innerHeight));
    const width=Math.max(1,right-left-24),height=Math.max(1,bottom-top-24);
    if(mode==='closed'&&shell.matches(':modal')){
      // Return to the reading layer before shrinking. Only the
      // source anchor sits above this layer; unrelated prose stays underneath.

      shell.close();shell.dataset.presentation='returning';shell.show();
      source.focus({preventScroll:true});
    }
    if(mode!=='closed') {
      shell.dataset.presentation=mode;
      if(mode==='modal') {
        const captionSpace=enrichment.props.caption?Math.min(120,height*.24):0;
        shell.style.setProperty('--tasty-caption-space',`${captionSpace}px`);
        const fitted=fitMedia({left:0,top:0,width:Math.min(1100,width),height:height-captionSpace},ratio,false);
        shell.style.width=`${fitted.width}px`;shell.style.height=`${fitted.height}px`;shell.style.maxHeight=`${height}px`;
        shell.style.left=`${left+12+(width-fitted.width)/2}px`;
        shell.style.top=`${top+12+(height-fitted.height-captionSpace)/2}px`;
        slot.current!.style.width='100%';slot.current!.style.marginLeft='0';slot.current!.style.height=`${fitted.height}px`;
        if(!shell.matches(':modal')){shell.close();shell.showModal();}
        if(bodyOverflow.current===null){bodyOverflow.current=document.body.style.overflow;document.body.style.overflow='hidden';}
      }
    }
    const target=mode==='closed'?rect(source):rect(slot.current!);
    // The aperture changes size; the media behind it keeps its full size.
    const fullArt=mode==='closed'&&fromArt?fromArt:fitMedia(target,ratio,false);
    const targetTitle=mode==='closed'?labelRect:{left:target.left+20,top:target.top+18,width:Math.max(1,target.width-76),height:labelRect.height};
    const targetArt={left:(target.width-fullArt.width)/2,top:(target.height-fullArt.height)/2,width:fullArt.width,height:fullArt.height};
    const initialArt=fromArt||{left:(from.width-fullArt.width)/2,top:(from.height-fullArt.height)/2,width:fullArt.width,height:fullArt.height};
    source.style.backgroundSize=`auto, ${fullArt.width}px ${fullArt.height}px`;
    const signature=JSON.stringify([mode,target,targetArt]);
    if(signature===lastTarget.current&&!matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    lastTarget.current=signature;
    const wasMoving=motion.current!==null;
    const velocity=motion.current?.velocity||[];
    const token=++generation.current;
    motion.current?.cancel();motion.current=null;
    const targetRadius=mode==='closed'?getComputedStyle(source).borderRadius:'0px';
    const targetShade=mode==='closed'?.58:0;
    Object.assign(frame.style,rectStyle(target),{borderRadius:targetRadius});Object.assign(media.style,rectStyle(targetArt));
    if(preview.current)Object.assign(preview.current.style,rectStyle(targetArt));
    shade.current!.style.opacity=String(targetShade);
    shell.dataset.moving='true';shell.dataset.closing=String(mode==='closed');
    setControlsReady(false);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const returnTitle=()=>{
      if(title.current!.parentNode===sourceLabel.current)return;
      const shadow=title.current!.style.textShadow;
      sourceLabel.current!.appendChild(title.current!);
      title.current!.classList.remove('tasty-media-overlay-title');
      title.current!.removeAttribute('style');
      Object.assign(title.current!.style,{color:'#fff',textShadow:shadow});
      sourceLabel.current!.removeAttribute('style');
      source.dataset.titleHome='true';
    };
    const finish=()=>{
      if(token!==generation.current)return;
      motion.current=null;frame.style.transform='';media.style.transform='';
      if(mode!=='closed')Object.assign(title.current!.style,rectStyle(targetTitle));
      shell.dataset.moving='false';
      setControlsReady(mode==='modal');
      if(mode==='modal'&&(was!=='modal'||wasMoving))revealCaption();
      source.style.setProperty('--tasty-source-white',mode==='closed'?'100%':'0%');
      if(mode==='closed') {
        const wasModal=shown.current==='modal';
        returnTitle();
        title.current!.removeAttribute('style');
        delete source.dataset.titleHome;
        shell.close();restoreBody();
        if(media instanceof HTMLVideoElement){media.pause();releasePlayback(media);}
        shown.current='closed';lastTarget.current='';delete source.dataset.mediaRaised;
        source.style.removeProperty('--tasty-source-white');source.style.removeProperty('--tasty-source-ink');
        if(wasModal)source.focus({preventScroll:true});
      }
    };
    if(mode!=='closed')shown.current=mode;
    const passive=was===mode&&!wasMoving&&changeReason.current!=='viewport';
    changeReason.current='measure';
    // Measurement corrections snap to their real geometry. User mode changes
    // share a single reversible flight; resize retains the same media instance.
    // Reveal native controls only after the aperture reaches its final size.
    // This keeps their layout stable while sharing the image opening animation.
    if(reduced||passive){finish();return;}
    const pack=(box:MediaRect,crop:MediaRect,radius:number,opacity:number,text:MediaRect)=>[box.left,box.top,box.width,box.height,crop.left,crop.top,crop.width,crop.height,radius,opacity,text.left,text.top,text.width,text.height];
    const paint=(v:number[])=>{
      const remaining=Math.hypot(v[10]-targetTitle.left,v[11]-targetTitle.top);
      const travel=Math.hypot(fromTitle.left-targetTitle.left,fromTitle.top-targetTitle.top);
      // Hand back while the aperture is still moving, before its sensitive rest frame.
      if(mode==='closed'&&remaining<=Math.min(12,travel*.12))returnTitle();
      if(title.current!.parentNode!==sourceLabel.current){
        Object.assign(title.current!.style,rectStyle({left:v[10],top:v[11],width:Math.max(1,v[12]),height:v[13]}));
      }
      // Resize only the clipping aperture; never scale the media texture.
      Object.assign(frame.style,rectStyle({left:v[0],top:v[1],width:Math.max(1,v[2]),height:Math.max(1,v[3])}),{transform:'',borderRadius:`${Math.max(0,v[8])}px`});
      Object.assign(media.style,rectStyle({left:v[4],top:v[5],width:v[6],height:v[7]}),{transform:''});
      if(preview.current)Object.assign(preview.current.style,rectStyle({left:v[4],top:v[5],width:v[6],height:v[7]}));
      shade.current!.style.opacity=String(Math.max(0,Math.min(1,v[9])));
      source.style.setProperty('--tasty-source-white',`${Math.max(0,Math.min(1,v[9]/.58))*100}%`);
    };
    motion.current=springFlight(pack(from,initialArt,fromRadius||0,fromShade,fromTitle),pack(target,targetArt,parseFloat(targetRadius)||0,targetShade,targetTitle),velocity,paint,finish);

  },[mode,activated,revision,restoreBody,portalRoot,revealCaption]);
  useEffect(()=>{
    const video=art.current;
    if(!(video instanceof HTMLVideoElement))return;
    if(mode==='modal'){video.loop=false;if(!video.paused)claimPlayback(video);}
  },[mode,activated]);
  const background=isImage?enrichment.props.src:enrichment.props.poster;
  const style:CSSProperties|undefined=typeof background==='string'&&safeMediaUrl(background)?{backgroundImage:`linear-gradient(0deg,rgba(0,0,0,.58),rgba(0,0,0,.58)),url(${JSON.stringify(background)})`}:undefined;
  const Icon=isImage?ImageIcon:Play;
  return <><button ref={anchor} type="button" aria-label={enrichment.anchor} className={`tasty-media-trigger tasty-visual-trigger tasty-${isImage?'image':'video'}-trigger`} data-thumbnail={!!style||undefined} style={style} aria-haspopup="dialog" aria-expanded={mode==='modal'} aria-controls={mode==='modal'?id:undefined} onKeyDown={event=>{if(event.key==='Escape')close();}} onClick={()=>request('modal')}><Icon className="tasty-media-kind" aria-hidden="true" size={14}/><span ref={sourceLabel} className="tasty-media-source-label"><span ref={title} className="tasty-media-retained-title">{children}</span></span></button>{portalRoot&&createPortal(<>
    <div ref={viewport} className="tasty-media-viewport" aria-hidden="true"/>
    <dialog ref={dialog} id={id} className="tasty-media-modal" aria-label={enrichment.anchor} aria-describedby={`${id}-caption`} onPointerMove={revealCaption} onFocusCapture={revealCaption} onCancel={event=>{event.preventDefault();close();}} onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();close();}}} onClick={event=>{if(currentMode.current==='closed'){request('modal');return;}if(event.target===event.currentTarget){const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();}}}>
      <header className="tasty-media-chrome"><button type="button" className="tasty-media-close" onClick={event=>{event.stopPropagation();close();}} aria-label={zh?'关闭媒体':'Close media'}><X size={18}/></button></header>
      <div ref={slot} className="tasty-media-slot"/>
      <div ref={stage} className="tasty-media-stage">
        {isImage?<img ref={node=>{art.current=node;}} src={activated?String(enrichment.props.src):undefined} alt={String(enrichment.props.alt)} onLoad={()=>{changeReason.current='measure';setRevision(value=>value+1);}} onError={()=>setError(true)}/>:<video ref={node=>{art.current=node;}} src={activated?String(enrichment.props.src):undefined} poster={typeof background==='string'&&safeMediaUrl(background)?background:undefined} controls={mode==='modal'&&controlsReady} playsInline preload={activated?'auto':'none'} onLoadedData={()=>setReadyVideoSource(String(enrichment.props.src))} onEmptied={()=>setReadyVideoSource(null)} onLoadedMetadata={()=>{changeReason.current='measure';setRevision(value=>value+1);}} onPlay={event=>{hideCaption();if(currentMode.current==='modal')claimPlayback(event.currentTarget);}} onError={()=>setError(true)}/>}
        {!isImage&&typeof background==='string'&&safeMediaUrl(background)&&<div
          ref={preview}
          className="tasty-video-preview"
          aria-hidden="true"
          data-revealed={mode==='modal'&&controlsReady&&readyVideoSource===String(enrichment.props.src)}
          style={{backgroundImage:`url(${JSON.stringify(background)})`}}
        />}
        <div ref={shade} className="tasty-media-shade"/>
      </div>
      <div id={`${id}-caption`} className="tasty-media-below-caption" data-visible={captionVisible&&mode==='modal'}>
        {enrichment.props.caption&&<p>{String(enrichment.props.caption)}</p>}
      </div>
      {error&&<div className="tasty-media-load-error" role="status"><p>{zh?'无法加载媒体':'Media unavailable'}</p><a href={String(enrichment.props.src)} target="_blank" rel="noreferrer">{zh?'打开原文件 ↗':'Open original ↗'}</a></div>}
    </dialog>
  </>,portalRoot)}</>;
}
