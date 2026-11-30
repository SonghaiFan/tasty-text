import {describe,it,expect,vi,afterEach} from 'vitest';
import {extractMetadata,pageUrl,publicAddress,publicTarget,fetchLinkMetadata} from '../server/link-preview.mjs';
import {fetchLinkPreview} from '../src/tasty/link-preview';
afterEach(()=>vi.unstubAllGlobals());
describe('page metadata',()=>{
 it('prefers Open Graph, decodes entities, resolves images and ignores body metadata',()=>{
  const result=extractMetadata('<html><head><title>Fallback</title><meta name="description" content="Fallback"><meta property="og:title" content="Moon &amp; Earth"><meta property="og:description" content="Real page description"><meta property="og:image" content="/moon.jpg"><meta property="og:image" content="/other.jpg"></head><body><meta property="og:site_name" content="Ignore me"></body></html>','https://example.com/article');
  expect(result).toMatchObject({title:'Moon & Earth',description:'Real page description',image:'https://example.com/moon.jpg'});expect(result.siteName).toBeUndefined();
 });
 it('falls back to Twitter or HTML metadata and rejects unsafe image schemes',()=>{
  expect(extractMetadata('<title>HTML title</title><meta name="description" content="Summary">','https://example.com')).toMatchObject({title:'HTML title',description:'Summary',image:undefined});
  expect(extractMetadata('<title>Fallback</title><meta name="twitter:title" content="Twitter"><meta property="og:image" content="javascript:alert(1)">','https://example.com')).toMatchObject({title:'Twitter',image:undefined});
 });
 it('rejects private, mapped, reserved and non-HTTP destinations',async()=>{
  for(const ip of ['127.0.0.1','10.1.2.3','169.254.169.254','172.16.1.1','192.168.0.1','100.64.0.1','0.0.0.0','224.0.0.1','::1','fc00::1','fe80::1','::ffff:127.0.0.1'])expect(publicAddress(ip),ip).toBe(false);
  expect(publicAddress('8.8.8.8')).toBe(true);expect(publicAddress('2606:4700:4700::1111')).toBe(true);
  for(const url of ['file:///etc/passwd','https://name:pass@example.com','http://example.com:8080'])expect(()=>pageUrl(url)).toThrow();
  for(const url of ['http://127.1','http://2130706433','http://[::ffff:127.0.0.1]'])await expect(publicTarget(url)).rejects.toThrow();
  await expect(fetchLinkMetadata('http://169.254.169.254/latest/meta-data')).rejects.toThrow();
 });
 it('loads generated metadata without an API and validates remote fields',async()=>{
  const fetch=vi.fn().mockResolvedValue({ok:true,json:async()=>({'https://example.com/static':{url:'https://example.com/static',title:'Actual title',image:'javascript:bad'}})});vi.stubGlobal('fetch',fetch);
  const value=await fetchLinkPreview('https://example.com/static',{endpoint:null,snapshotUrl:'/snapshots.json'});
  expect(value.title).toBe('Actual title');expect(value.image).toBeUndefined();expect(fetch).toHaveBeenCalledTimes(1);
  await fetchLinkPreview('https://example.com/static',{endpoint:null,snapshotUrl:'/snapshots.json'});expect(fetch).toHaveBeenCalledTimes(1);
 });
 it('reports unavailable metadata for static links missing from the snapshot',async()=>{
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,json:async()=>({})}));
  await expect(fetchLinkPreview('https://example.com/missing',{endpoint:null,snapshotUrl:'/empty.json'})).rejects.toThrow('Preview unavailable');
 });
});
