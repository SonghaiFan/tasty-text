import {afterEach,expect,it,vi} from 'vitest';
import {fetchStockPrice} from '../server/stock-price.mjs';
afterEach(()=>vi.unstubAllGlobals());
it('normalizes ticker, filters missing samples and uses previous close',async()=>{
 const fetcher=vi.fn().mockResolvedValue({ok:true,json:async()=>({chart:{result:[{timestamp:[1,2,3],meta:{currency:'USD',chartPreviousClose:100},indicators:{quote:[{close:[101,null,102]}]}}]}})});
 vi.stubGlobal('fetch',fetcher);
 const quote=await fetchStockPrice('test','1d');
 expect(quote.prices).toEqual([101,102]);expect(quote.baseline).toBe(100);expect(quote.symbol).toBe('TEST');expect(quote.labels).toHaveLength(2);
 await fetchStockPrice('TEST','1d');expect(fetcher).toHaveBeenCalledTimes(1);
});
it('rejects invalid ticker before making a request',async()=>{
 const fetcher=vi.fn();vi.stubGlobal('fetch',fetcher);
 await expect(fetchStockPrice('../secret')).rejects.toThrow('Invalid ticker');expect(fetcher).not.toHaveBeenCalled();
});
it('does not invent data when provider fails',async()=>{
 vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:false}));
 await expect(fetchStockPrice('FAIL')).rejects.toThrow('unavailable');
});
it.each([['1d','5m',90],['5d','30m',100],['1mo','1h',100],['3mo','1d',100],['6mo','1d',100],['ytd','1d',100],['1y','1d',100],['5y','1wk',100],['max','1mo',100]] as const)('requests %s with %s samples and the right baseline',async(range,interval,baseline)=>{
 const fetcher=vi.fn().mockResolvedValue({ok:true,json:async()=>({chart:{result:[{timestamp:[1,2],meta:{currency:'USD',chartPreviousClose:90},indicators:{quote:[{close:[100,110]}]}}]}})});
 vi.stubGlobal('fetch',fetcher);
 const quote=await fetchStockPrice('RANGES',range);
 const url=fetcher.mock.calls[0][0] as URL;
 expect(url.searchParams.get('range')).toBe(range);expect(url.searchParams.get('interval')).toBe(interval);
 expect(quote.baseline).toBe(baseline);
});
it('rejects unsupported ranges without contacting the provider',async()=>{
 const fetcher=vi.fn();vi.stubGlobal('fetch',fetcher);
 // @ts-expect-error invalid external input
 await expect(fetchStockPrice('MSFT','all')).rejects.toThrow('Invalid stock range');
 expect(fetcher).not.toHaveBeenCalled();
});
