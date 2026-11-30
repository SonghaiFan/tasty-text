import {lookup} from 'node:dns/promises';
import {request as httpRequest} from 'node:http';
import {request as httpsRequest} from 'node:https';
import {parse} from 'parse5';
import ipaddr from 'ipaddr.js';

const MAX_BYTES=1024*1024,TTL=3600000;
const cache=new Map();
export function publicAddress(address){
 try{return ipaddr.process(address).range()==='unicast';}catch{return false;}
}
export function pageUrl(input){
 const url=new URL(input);
 if(!['http:','https:'].includes(url.protocol)||url.username||url.password||url.port||url.href.length>4096)throw new Error('Unsupported URL');
 url.hash='';return url;
}
export async function publicTarget(input){
 const url=pageUrl(input),hostname=url.hostname.replace(/^\[|\]$/g,'');
 const addresses=ipaddr.isValid(hostname)?[{address:hostname,family:ipaddr.parse(hostname).kind()==='ipv4'?4:6}]:await lookup(hostname,{all:true});
 if(!addresses.length||addresses.some(a=>!publicAddress(a.address)))throw new Error('Private or reserved destination');
 return {url,...addresses[0]};
}
/** Parse text metadata only. Scripts, remote HTML and canonical URL overrides are never returned. */
export function extractMetadata(html,url){
 const tree=parse(html),meta=new Map();let title='',base;
 const text=node=>(node.value||'')+(node.childNodes||[]).map(text).join('');
 function visit(node){
  if(node.tagName==='base'&&!base){const href=node.attrs.find(a=>a.name==='href')?.value;try{if(href)base=pageUrl(new URL(href,url).href).href;}catch{}}
  if(node.tagName==='title'&&!title)title=text(node);
  if(node.tagName==='meta'){
   const attrs=Object.fromEntries(node.attrs.map(a=>[a.name,a.value]));
   const key=(attrs.property||attrs.name||'').toLowerCase();
   if(attrs.content?.trim()&&!meta.has(key))meta.set(key,attrs.content);
  }
  for(const child of node.childNodes||[])visit(child);
 }
 // Only the document head supplies preview metadata.
 const head=tree.childNodes.find(n=>n.tagName==='html')?.childNodes.find(n=>n.tagName==='head');if(head)visit(head);
 const clean=(value,max)=>value?.replace(/\s+/g,' ').trim().slice(0,max)||undefined;
 let image;try{image=pageUrl(new URL(meta.get('og:image:secure_url')||meta.get('og:image')||meta.get('twitter:image')||'',base||url).href).href;}catch{}
 if(!meta.get('og:image:secure_url')&&!meta.get('og:image')&&!meta.get('twitter:image'))image=undefined;
 return {url,title:clean(meta.get('og:title')||meta.get('twitter:title')||title,300),description:clean(meta.get('og:description')||meta.get('twitter:description')||meta.get('description'),1000),image,imageAlt:clean(meta.get('og:image:alt'),300),siteName:clean(meta.get('og:site_name'),150),fetchedAt:new Date().toISOString()};
}
async function readPage(target,signal){
 return new Promise((resolve,reject)=>{
  const request=(target.url.protocol==='https:'?httpsRequest:httpRequest)(target.url,{
   signal,agent:false,headers:{'User-Agent':'TastyText-LinkPreview/1.0','Accept':'text/html,application/xhtml+xml','Accept-Encoding':'identity'},
   // Pin the validated address: the socket must not perform a second DNS lookup.
   lookup:(_hostname,options,callback)=>options.all?callback(null,[{address:target.address,family:target.family}]):callback(null,target.address,target.family),
  },response=>{
   const status=response.statusCode||0;
   if([301,302,303,307,308].includes(status)){response.destroy();resolve({redirect:response.headers.location});return;}
   if(status<200||status>=300||!/^text\/html\b|^application\/xhtml\+xml\b/i.test(response.headers['content-type']||'')||!['identity',undefined].includes(response.headers['content-encoding'])){response.destroy();reject(new Error('Page unavailable'));return;}
   const chunks=[];let size=0;
   response.on('data',chunk=>{size+=chunk.length;if(size>MAX_BYTES){response.destroy(new Error('Page too large'));return;}chunks.push(chunk);});
   response.on('error',reject);response.on('end',()=>resolve({html:Buffer.concat(chunks).toString('utf8')}));
  });request.on('error',reject);request.end();
 });
}
export async function fetchLinkMetadata(input){
 const key=pageUrl(input).href,hit=cache.get(key);if(hit&&hit.expires>Date.now())return hit.value;
 const signal=AbortSignal.timeout(8000);
 // The race bounds DNS resolution as well as socket activity.
 const work=(async()=>{
  let url=key;
  for(let i=0;i<5;i++){
   signal.throwIfAborted();const target=await publicTarget(url);signal.throwIfAborted();
   const result=await readPage(target,signal);
   if(result.redirect){url=pageUrl(new URL(result.redirect,url).href).href;continue;}
   if(result.html===undefined)throw new Error('Invalid redirect');
   const value=extractMetadata(result.html,url);
   if(value.image){try{await publicTarget(value.image);}catch{delete value.image;}}
   signal.throwIfAborted();return value;
  }throw new Error('Too many redirects');
 })();
 let onAbort;
 try{
  const value=await Promise.race([work,new Promise((_,reject)=>{onAbort=()=>reject(new Error('Preview timed out'));signal.addEventListener('abort',onAbort,{once:true});})]);
  if(cache.size>=200)cache.delete(cache.keys().next().value);cache.set(key,{value,expires:Date.now()+TTL});return value;
 }finally{signal.removeEventListener('abort',onAbort);}
}
let active=0;
/** Node HTTP handler, usable in Vite middleware or a Vercel function. */
export async function linkPreviewHandler(req,res){
 res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET'){res.statusCode=405;res.setHeader('Allow','GET');res.end('{}');return;}
 if(active>=8){res.statusCode=429;res.end('{}');return;}
 active++;
 try{
  const url=new URL(req.url,'http://localhost').searchParams.get('url');if(!url)throw new Error('Missing URL');
  const value=await fetchLinkMetadata(url);res.setHeader('Cache-Control','public, max-age=3600');res.end(JSON.stringify(value));
 }catch{res.statusCode=422;res.setHeader('Cache-Control','no-store');res.end(JSON.stringify({error:'Preview unavailable'}));}finally{active--;}
}
