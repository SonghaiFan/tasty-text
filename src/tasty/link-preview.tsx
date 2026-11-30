import {createContext,useContext,type ReactNode} from 'react';
export interface LinkMetadata {url:string;title?:string;description?:string;image?:string;imageAlt?:string;siteName?:string;fetchedAt?:string}
export interface LinkPreviewOptions {endpoint?:string|null;snapshotUrl?:string}
const Context=createContext<LinkPreviewOptions>({endpoint:'/api/link-preview'});
/** Use a host endpoint, or a generated JSON snapshot on static sites. */
export function LinkPreviewProvider({children,endpoint='/api/link-preview',snapshotUrl}:LinkPreviewOptions&{children:ReactNode}){
 return <Context.Provider value={{endpoint,snapshotUrl}}>{children}</Context.Provider>;
}
export const useLinkPreviewOptions=()=>useContext(Context);
const cache=new Map<string,{value:LinkMetadata;expires:number}>();
function metadata(value:unknown):LinkMetadata{
 if(!value||typeof value!=='object')throw new Error('Invalid preview');
 const data=value as Record<string,unknown>;
 const url=(value:unknown)=>{if(typeof value!=='string')return undefined;try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:undefined;}catch{return undefined;}};
 const destination=url(data.url);if(!destination)throw new Error('Invalid preview URL');
 const text=(key:string,max:number)=>typeof data[key]==='string'?data[key].slice(0,max):undefined;
 return {url:destination,title:text('title',300),description:text('description',1000),image:url(data.image),imageAlt:text('imageAlt',300),siteName:text('siteName',150),fetchedAt:text('fetchedAt',50)};
}
export async function fetchLinkPreview(input:string,options:LinkPreviewOptions={},signal?:AbortSignal):Promise<LinkMetadata>{
 const url=new URL(input);url.hash='';const key=JSON.stringify([options.endpoint,options.snapshotUrl,url.href]);
 const hit=cache.get(key);if(hit&&hit.expires>Date.now())return hit.value;
 const timeout=AbortSignal.timeout(10000),abort=signal?AbortSignal.any([signal,timeout]):timeout;
 let value:LinkMetadata|undefined;
 const endpoint=options.endpoint===undefined?'/api/link-preview':options.endpoint;
 if(endpoint){
  try{
   const target=new URL(endpoint,window.location.href);target.searchParams.set('url',url.href);
   const res=await fetch(target,{signal:abort,credentials:'omit',referrerPolicy:'no-referrer'});if(res.ok)value=metadata(await res.json());
  }catch{abort.throwIfAborted();}
 }
 if(!value&&options.snapshotUrl){
  try{const res=await fetch(options.snapshotUrl,{signal:abort,credentials:'omit'});if(res.ok){const all=await res.json();if(all[url.href])value=metadata(all[url.href]);}}catch{abort.throwIfAborted();}
 }
 if(!value)throw new Error('Preview unavailable');
 if(cache.size>=200)cache.delete(cache.keys().next().value!);cache.set(key,{value,expires:Date.now()+3600000});return value;
}
