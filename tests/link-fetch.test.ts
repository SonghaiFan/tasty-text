import {EventEmitter} from 'node:events';
import {beforeEach,describe,it,expect,vi} from 'vitest';
const mocks=vi.hoisted(()=>({lookup:vi.fn(),request:vi.fn()}));
vi.mock('node:dns/promises',()=>({lookup:mocks.lookup}));
vi.mock('node:http',()=>({request:mocks.request}));
vi.mock('node:https',()=>({request:mocks.request}));
import {fetchLinkMetadata} from '../server/link-preview.mjs';
function reply(status:number,headers:Record<string,string>,body=''){
 mocks.request.mockImplementationOnce((_url,options,callback)=>{
  const req=new EventEmitter() as EventEmitter&{end:()=>void};
  req.end=()=>queueMicrotask(()=>{
   const res=new EventEmitter() as EventEmitter&{statusCode:number;headers:Record<string,string>;destroy:ReturnType<typeof vi.fn>};
   res.statusCode=status;res.headers=headers;res.destroy=vi.fn(error=>{if(error)queueMicrotask(()=>res.emit('error',error));});callback(res);
   if(body){res.emit('data',Buffer.from(body));if(!res.destroy.mock.calls.length)res.emit('end');}
  });return req;
 });
}
beforeEach(()=>{vi.resetAllMocks();mocks.lookup.mockResolvedValue([{address:'8.8.8.8',family:4}]);});
describe('metadata fetch boundary',()=>{
 it('pins DNS results for the connection and caches successful responses',async()=>{
  reply(200,{'content-type':'text/html'},'<title>Fetched title</title>');
  expect((await fetchLinkMetadata('https://public.example/pinned')).title).toBe('Fetched title');
  const options=mocks.request.mock.calls[0][1],callback=vi.fn();options.lookup('public.example',{all:true},callback);
  expect(callback).toHaveBeenCalledWith(null,[{address:'8.8.8.8',family:4}]);expect(options.agent).toBe(false);
  await fetchLinkMetadata('https://public.example/pinned');expect(mocks.request).toHaveBeenCalledTimes(1);
 });
 it('revalidates redirect targets before making a second request',async()=>{
  reply(302,{location:'http://127.0.0.1/admin'});
  await expect(fetchLinkMetadata('https://public.example/redirect')).rejects.toThrow('Private');expect(mocks.request).toHaveBeenCalledTimes(1);
 });
 it('rejects mixed public/private DNS answers and oversized pages',async()=>{
  mocks.lookup.mockResolvedValueOnce([{address:'8.8.8.8',family:4},{address:'10.0.0.1',family:4}]);
  await expect(fetchLinkMetadata('https://mixed.example')).rejects.toThrow('Private');expect(mocks.request).not.toHaveBeenCalled();
  reply(200,{'content-type':'text/html'},'x'.repeat(1024*1024+1));
  await expect(fetchLinkMetadata('https://public.example/large')).rejects.toThrow('too large');
 });
 it('rejects non-HTML content',async()=>{
  reply(200,{'content-type':'application/pdf'});
  await expect(fetchLinkMetadata('https://public.example/pdf')).rejects.toThrow('unavailable');
 });
});
