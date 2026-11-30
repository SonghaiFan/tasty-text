import {useEffect,useRef,useState} from 'react';
import {freezeStocks} from './freeze-stocks';
import {Brand} from '../shared/Brand';
import {playgroundExamples} from './examples';
import {MdxPreview} from '../shared/MdxPreview';
import {FontShowcase} from './FontShowcase';

function initialExample(){const id=typeof window==='undefined'?'':window.location.hash.slice(1);return playgroundExamples.some(item=>item.id===id)?id:null;}
export function App(){
 const [sample,setSample]=useState(initialExample);
 const [drafts,setDrafts]=useState<Record<string,string>>(()=>Object.fromEntries(playgroundExamples.map(item=>[item.id,item.source])));
 const source=sample?drafts[sample]:'';
 const latestDrafts=useRef(drafts);latestDrafts.current=drafts;
 function setSource(value:string){if(!sample)return;setDrafts(current=>({...current,[sample]:value}));}
 function selectExample(id:string|null){setSample(id);setMessage('');window.location.hash=id??'';window.scrollTo(0,0);}
 useEffect(()=>{const sync=()=>setSample(initialExample());window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync);},[]);
 const [message,setMessage]=useState('');
 const [freezing,setFreezing]=useState(false);
 async function freeze(){
  if(!sample)return;
  const id=sample,original=source;
  setFreezing(true);setMessage('正在保存行情快照…');
  try{
   const result=await freezeStocks(original);
   if(latestDrafts.current[id]!==original){setMessage('代码已修改，未写入快照。请重新冻结。');return;}
   setDrafts(current=>({...current,[id]:result.source}));
   setMessage(result.count?`已将 ${result.count} 个行情快照写入 MDX`:'没有待冻结的行情。已有快照保持不变，live 模式会自动更新。');
  }catch(error){setMessage(error instanceof Error?error.message:'无法获取行情');}
  finally{setFreezing(false);}
 }

 async function copy(){try{await navigator.clipboard.writeText(source);setMessage('已复制 MDX');}catch{setMessage('请在编辑器中选择并复制 MDX');}}
 return <div className="playground">
  <header className="masthead"><a className="wordmark" href={import.meta.env.VITE_HOME_URL||'/'}><Brand/></a><nav aria-label="Playground navigation">{!sample&&<a href="#fonts">Fonts</a>}<a href={import.meta.env.VITE_DOCS_URL||import.meta.env.BASE_URL+'docs/'}>Docs</a></nav></header>
  <main>
   <header className="intro"><h1>{sample?playgroundExamples.find(item=>item.id===sample)?.label:'A little more taste.'}</h1><p>{sample?'直接编辑 MDX，实时查看效果。':'直接试试卡片里的交互，再编辑 MDX，写出自己的表达。'}</p></header>
   {!sample?<><div className="example-gallery" aria-label="Example gallery">{playgroundExamples.filter(item=>item.id!=='apollo').map(item=><article className="example-card" key={item.id}>
    <div className="card-preview"><MdxPreview source={drafts[item.id]}/></div>
    <div className="card-caption"><h2>{item.label}</h2><button className="card-edit" aria-label={`编辑 ${item.label}`} onClick={()=>selectExample(item.id)}>编辑 MDX ↗</button></div>
   </article>)}</div><FontShowcase/></>:<>
   <div className="workspace-toolbar"><button onClick={()=>selectExample(null)}>← Gallery</button><label>Example <select aria-label="Example" value={sample} onChange={e=>selectExample(e.target.value)}>{playgroundExamples.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}</select></label><div>{source.includes('<StockPrice')&&<button disabled={freezing} onClick={freeze}>冻结行情到 MDX</button>}<button onClick={()=>{setSource(playgroundExamples.find(item=>item.id===sample)!.source);setMessage('');}}>恢复示例</button><button className="primary-button" onClick={copy}>复制 MDX</button></div></div>
   <div className="mdx-workspace">
    <section className="mdx-source"><label htmlFor="playground-mdx">MDX</label><textarea id="playground-mdx" aria-label="MDX source" spellCheck={false} value={source} onChange={e=>{setSource(e.target.value);setMessage('');}}/><p className="hint">Tasty Text 组件已内置，可直接使用。</p><p role="status">{message}</p></section>
    <section className="mdx-preview" aria-label="Live preview"><h2>Preview</h2><MdxPreview source={source}/></section>
   </div>
   </>}
  </main>
  <footer>Tasty Text · MDX playground</footer>
 </div>;
}
