import {useEffect,useRef,useState} from 'react';
import {fetchWikipediaPreview,wikipediaArticle} from '../tasty/wikipedia-api';
type Props=Record<string,string|number>;
export function WikipediaFields({value,onChange,onBusyChange,language='en'}:{value:Props;onChange:(props:Props)=>void;onBusyChange?:(busy:boolean)=>void;language?:'en'|'zh'}){
 const zh=language==='zh',t=(a:string,b:string)=>zh?a:b;
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 useEffect(()=>{onBusyChange?.(busy);return()=>onBusyChange?.(false);},[busy,onBusyChange]);
 const active=useRef<AbortController|null>(null),generation=useRef(0),latest=useRef(value),change=useRef(onChange),timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 latest.current=value;change.current=onChange;
 const cancel=()=>{clearTimeout(timer.current);generation.current++;active.current?.abort();setBusy(false);};
 useEffect(()=>()=>{clearTimeout(timer.current);generation.current++;active.current?.abort();},[]);
 const load=async(input:string)=>{
  cancel();const id=++generation.current,controller=new AbortController();active.current=controller;setBusy(true);setError('');
  try{const result=await fetchWikipediaPreview(input,{signal:controller.signal});if(id===generation.current)change.current({...result});}
  catch(error){if(id===generation.current&&!controller.signal.aborted)setError(error instanceof Error?error.message:String(error));}
  finally{if(id===generation.current)setBusy(false);}
 };
 const edit=(key:string,next:string)=>{cancel();setError('');const props={...latest.current,[key]:next};if(key==='summary'||key==='title')props.attribution=props.fetchedAt?'edited':'author';if(key==='image')delete props.imageSource;change.current(props);};
 const urlChange=(url:string)=>{cancel();setError('');change.current({url,summary:''});try{wikipediaArticle(url);timer.current=setTimeout(()=>void load(url),500);}catch{/* Wait for a complete URL; manual fetch reports errors. */}};
 return <section className="tasty-wiki-fields" aria-label={t('维基百科内容','Wikipedia content')}>
  <label>{t('维基百科词条链接','Wikipedia article URL')}<input required value={String(value.url||'')} onChange={e=>urlChange(e.target.value)} placeholder="https://en.wikipedia.org/wiki/Apollo_11"/></label>
  <button type="button" disabled={busy||!value.url} onClick={()=>void load(String(value.url))}>{busy?t('正在获取…','Fetching…'):value.summary?t('刷新词条','Refresh article'):t('获取预览','Fetch preview')}</button>
  <p className="tasty-wiki-help" role="status">{busy?t('正在获取标题、摘要和预览图…','Fetching the title, summary and preview image…'):t('粘贴链接即可自动获取。确认后插入，刷新会替换下面的内容。','Paste a link to fetch automatically. Review before inserting; refresh replaces the fields below.')}</p>
  {error&&<p className="tasty-wiki-error" role="alert">{error}</p>}
  {value.summary&&<div className="tasty-wiki-draft"><div><strong>{value.title||t('词条预览','Article preview')}</strong><p>{value.summary}</p></div>{value.image&&<img src={String(value.image)} alt=""/>}</div>}
  <details><summary>{t('编辑摘要与图片','Edit summary and image')}</summary><label>{t('标题','Title')}<input value={String(value.title||'')} onChange={e=>edit('title',e.target.value)}/></label><label>{t('摘要','Summary')}<textarea value={String(value.summary||'')} onChange={e=>edit('summary',e.target.value)} rows={4}/></label><label>{t('图片地址','Image URL')}<input value={String(value.image||'')} onChange={e=>edit('image',e.target.value)}/></label></details>
 </section>;
}
