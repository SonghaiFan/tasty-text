import {afterEach,expect,it,vi} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {freezeStocks} from '../src/playground/freeze-stocks';
import {compileMdx} from '../src/shared/compile-mdx';
import {tastyComponents} from '../src/tasty/mdx';
const quote={prices:[100,102],labels:['09:30','09:35'],baseline:99,currency:'USD',asOf:'2026-11-19T14:35:00.000Z'};
afterEach(()=>vi.unstubAllGlobals());
it('writes a durable snapshot into valid MDX and never refetches saved data',async()=>{
 const fetcher=vi.fn().mockResolvedValue({ok:true,json:async()=>quote});vi.stubGlobal('fetch',fetcher);
 const draft='Price: <StockPrice symbol="MSFT" mode="freeze" scale="fibonacci" />.';
 const saved=await freezeStocks(draft);
 expect(saved.count).toBe(1);expect(saved.source).toContain('asOf={"2026-11-19T14:35:00.000Z"}');
 const Content=await compileMdx(saved.source);
 const html=renderToStaticMarkup(<Content components={tastyComponents}/>);
 expect(html).toContain('$102.00');expect(html).toContain('+3.03%');
 expect((await freezeStocks(saved.source)).source).toBe(saved.source);expect(fetcher).toHaveBeenCalledTimes(1);
});
it('leaves live components and fenced examples untouched',async()=>{
 const fetcher=vi.fn();vi.stubGlobal('fetch',fetcher);
 const source='<StockPrice symbol="MSFT" mode="live" />\n\n```mdx\n<StockPrice symbol="AAPL" />\n```';
 expect((await freezeStocks(source)).source).toBe(source);expect(fetcher).not.toHaveBeenCalled();
});
it('validates all tickers before fetching and leaves expressions unevaluated',async()=>{
 const fetcher=vi.fn();vi.stubGlobal('fetch',fetcher);
 await expect(freezeStocks('<StockPrice symbol="MSFT" /> <StockPrice symbol={ticker} />')).rejects.toThrow('literal');
 expect(fetcher).not.toHaveBeenCalled();
});
it('fails without producing partial MDX when fetching fails',async()=>{
 vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:false}));
 await expect(freezeStocks('<StockPrice symbol="MSFT" />')).rejects.toThrow('unavailable');
});
it('captures the requested range and preserves it in copied MDX',async()=>{
 const fetcher=vi.fn().mockResolvedValue({ok:true,json:async()=>quote});vi.stubGlobal('fetch',fetcher);
 const saved=await freezeStocks('<StockPrice symbol="MSFT" range="3mo" />');
 expect(fetcher.mock.calls[0][0]).toContain('range=3mo');expect(saved.source).toContain('range="3mo"');
});
it('rejects computed or unsupported freeze ranges before fetching',async()=>{
 const fetcher=vi.fn();vi.stubGlobal('fetch',fetcher);
 await expect(freezeStocks('<StockPrice symbol="MSFT" range={period} />')).rejects.toThrow('literal range');
 expect(fetcher).not.toHaveBeenCalled();
});
