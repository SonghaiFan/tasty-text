import { wikipediaUrl } from './registry.js';
export interface WikipediaSnapshot { url:string; title:string; summary:string; image?:string; imageSource?:string; fetchedAt:string; revision?:string; attribution:'wikipedia' }
export function wikipediaArticle(input:string):{origin:string;title:string;url:string}{
 const parsed=new URL(input.trim());
 parsed.hostname=parsed.hostname.replace(/\.m\.wikipedia\.org$/,'.wikipedia.org');
 if(!wikipediaUrl(parsed.href)||parsed.port)throw new Error('Enter an HTTPS Wikipedia article link. / 请输入 HTTPS 维基百科词条链接。');
 const title=decodeURIComponent(parsed.pathname.slice(6)).replaceAll('_',' ').trim();
 if(!title||title.includes('|')||title.length>500||/[\u0000-\u001f]/.test(title))throw new Error('Invalid article title. / 词条标题无效。');
 return {origin:parsed.origin,title,url:`${parsed.origin}/wiki/${encodeURIComponent(title.replaceAll(' ','_'))}`};
}
/** Fetch only on author request. Plain text is stored, never remote HTML. */
export async function fetchWikipediaPreview(input:string,options:{signal?:AbortSignal;fetch?:typeof fetch}={}):Promise<WikipediaSnapshot>{
 const article=wikipediaArticle(input),controller=new AbortController();
 const abort=()=>controller.abort(options.signal?.reason);if(options.signal?.aborted)abort();else options.signal?.addEventListener('abort',abort,{once:true});
 const timer=setTimeout(()=>controller.abort(new Error('Wikipedia request timed out. / 维基百科请求超时。')),12000);
 try{
  const params=new URLSearchParams({action:'query',format:'json',formatversion:'2',prop:'extracts|pageimages|info|pageprops',titles:article.title,exintro:'1',explaintext:'1',exchars:'900',piprop:'thumbnail|name',pithumbsize:'640',inprop:'url',redirects:'1',origin:'*'});
  const response=await(options.fetch||fetch)(`${article.origin}/w/api.php?${params}`,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw new Error(`Wikipedia ${response.status}. Try again. / 获取失败，请重试。`);
  const data=await response.json();
  if(data.error)throw new Error('Wikipedia could not process this article. / 维基百科无法处理该词条。');
  const page=data.query?.pages?.[0];
  if(!page||page.missing||page.invalid||page.ns!==0)throw new Error('Article not found. / 没有找到百科词条。');
  if(page.pageprops&&Object.hasOwn(page.pageprops,'disambiguation'))throw new Error('This is a disambiguation page. Choose a specific article. / 这是消歧义页面，请选择具体词条。');
  if(typeof page.title!=='string'||typeof page.extract!=='string'||!page.extract.trim())throw new Error('No summary available. You can enter one manually. / 词条没有摘要，可手动填写。');
  const url=wikipediaArticle(`${article.origin}/wiki/${encodeURIComponent(page.title.replaceAll(' ','_'))}`).url;
  let image:string|undefined;try{const candidate=new URL(page.thumbnail?.source);if(candidate.protocol==='https:'&&['upload.wikimedia.org','thumb.wikimedia.org'].includes(candidate.hostname)&&!candidate.username&&!candidate.password)image=candidate.href;}catch{/* Image is optional. */}
  return {url,title:page.title.slice(0,500),summary:page.extract.trim().slice(0,4000),...(image?{image,...(typeof page.pageimage==='string'?{imageSource:`${article.origin}/wiki/${encodeURIComponent('File:'+page.pageimage)}`}:{})}:{}),fetchedAt:new Date().toISOString(),...(Number.isSafeInteger(page.lastrevid)&&page.lastrevid>0?{revision:String(page.lastrevid)}:{}),attribution:'wikipedia'};
 }finally{clearTimeout(timer);options.signal?.removeEventListener('abort',abort);}
}
