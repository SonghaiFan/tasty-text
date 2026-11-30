import { VisualMedia } from './visual-media.js';
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Play, Pause, LoaderCircle } from 'lucide-react';
import type { ResolvedEnrichment } from './schema.js';
import { safeMediaUrl } from './registry.js';
import { claimPlayback, releasePlayback, clipBounds } from './media-playback.js';

export interface MediaProps { enrichment: ResolvedEnrichment; children?: ReactNode; uiLanguage?: 'en'|'zh' }

function InlineAudio({ enrichment, children, uiLanguage = 'en' }: MediaProps) {
  const media = useRef<HTMLAudioElement>(null), button = useRef<HTMLButtonElement>(null);
  const descriptionId = useId();
  const [playing, setPlaying] = useState(false), [waiting, setWaiting] = useState(false), [error, setError] = useState(false);
  const start = typeof enrichment.props.start === 'number' ? enrichment.props.start : 0;
  const end = typeof enrichment.props.end === 'number' ? enrichment.props.end : undefined;
  const src = String(enrichment.props.src);
  const zh = uiLanguage === 'zh';
  const ended = useRef(false), requested = useRef(false);
  const paint = useCallback(() => {
    const audio = media.current;
    if (!audio) return;
    const bounds = clipBounds(audio.duration, start, end);
    if (!bounds) return;
    const progress = Math.max(0, Math.min(1, (audio.currentTime - bounds.start) / (bounds.end - bounds.start)));
    button.current?.style.setProperty('--tasty-audio-progress', `${progress * 100}%`);
    if (audio.currentTime >= bounds.end) { ended.current = true; requested.current = false; audio.pause(); }
  }, [start,end]);
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => { paint(); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing,paint]);
  useEffect(() => {
    const audio = media.current;
    return () => { requested.current = false; if (audio) { audio.pause(); releasePlayback(audio); audio.removeAttribute('src'); audio.load(); } };
  }, [enrichment,src,start,end]);
  const fail = () => { requested.current = false; media.current?.pause(); setWaiting(false); setPlaying(false); setError(true); };
  const metadata = () => {
    const audio = media.current!;
    const bounds = clipBounds(audio.duration,start,end);
    if (!bounds) { fail(); return; }
    if (audio.currentTime < bounds.start || audio.currentTime >= bounds.end) audio.currentTime = bounds.start;
    paint();
  };
  const toggle = () => {
    const audio = media.current!;
    if (requested.current || !audio.paused) { requested.current = false; audio.pause(); setWaiting(false); return; }
    setError(false); setWaiting(true); requested.current = true;
    claimPlayback(audio);
    if (!audio.getAttribute('src') || error) { audio.src = src; audio.load(); }
    if (audio.readyState >= 1) {
      if (!clipBounds(audio.duration,start,end)) { fail(); return; }
      if (ended.current || audio.currentTime < start) audio.currentTime = start;
    }
    ended.current = false;
    // Call play in the user gesture, including on mobile. Metadata applies the clip start.
    void audio.play().catch(reason => { if (reason?.name !== 'AbortError' && requested.current) fail(); });
  };
  const Icon = waiting ? LoaderCircle : playing ? Pause : Play;
  const action = error ? (zh ? '重试音频' : 'Retry audio') : playing || waiting ? (zh ? '暂停音频' : 'Pause audio') : (zh ? '播放音频' : 'Play audio');
  return <span className="tasty-audio">
    <button ref={button} type="button" className="tasty-media-trigger tasty-audio-trigger" aria-label={`${action}: ${enrichment.anchor}`} aria-pressed={playing} aria-busy={waiting} aria-describedby={enrichment.props.caption ? descriptionId : undefined} data-playing={playing} data-error={error || undefined} title={String(enrichment.props.caption || '')} onClick={toggle} onKeyDown={event=>{if(event.key==='Escape'){requested.current=false;media.current?.pause();setWaiting(false);}}}>
      <Icon aria-hidden="true" className="tasty-media-kind" size={14} />{children}
      {end !== undefined && <span aria-hidden="true" className="tasty-media-duration">{Math.round((end-start)*10)/10}s</span>}
    </button>
    <audio ref={media} hidden preload="none" onLoadedMetadata={metadata} onTimeUpdate={paint} onPlay={()=>{if(!requested.current){media.current?.pause();return;}claimPlayback(media.current!);setPlaying(true);}} onPlaying={()=>setWaiting(false)} onWaiting={()=>{if(requested.current)setWaiting(true);}} onPause={()=>{requested.current=false;setPlaying(false);setWaiting(false);}} onEnded={()=>{ended.current=true;requested.current=false;setPlaying(false);setWaiting(false);button.current?.style.setProperty('--tasty-audio-progress','100%');}} onError={fail} />
    {enrichment.props.caption && <span id={descriptionId} className="tasty-media-sr">{enrichment.props.caption}</span>}
    {error && <span className="tasty-media-error" role="status">{zh ? ' 音频暂不可用。' : ' Audio unavailable.'}<a href={src} target="_blank" rel="noreferrer">{zh ? '打开文件' : 'Open file'}</a></span>}
  </span>;
}

export function Media(props:MediaProps) {
  if(typeof props.enrichment.props.src!=='string'||!safeMediaUrl(props.enrichment.props.src))return <span>{props.children}</span>;
  return props.enrichment.component==='Audio'?<InlineAudio key={`${props.enrichment.props.src}:${props.enrichment.props.start}:${props.enrichment.props.end}`} {...props}/>:<VisualMedia key={`${props.enrichment.component}:${props.enrichment.props.src}`} {...props}/>;
}
export const Image=Media;
export const Video=Media;
export const Audio=Media;
