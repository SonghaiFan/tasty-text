// Same Yahoo chart endpoint used by frankie-stocks. No credentials sent to browsers.
const cache=new Map();
const intervals={ '1d':'5m', '5d':'30m', '1mo':'1h', '3mo':'1d', '6mo':'1d', 'ytd':'1d', '1y':'1d', '5y':'1wk', 'max':'1mo' };
const validRange=range=>Object.hasOwn(intervals,range);
export async function fetchStockPrice(symbol,range='1mo'){
 if(typeof symbol!=='string'||! /^[A-Za-z0-9.^=-]{1,20}$/.test(symbol))throw new Error('Invalid ticker');
 if(!validRange(range))throw new Error('Invalid stock range');
 symbol=symbol.toUpperCase();
 const key=`${symbol}:${range}`;
 const cached=cache.get(key);
 if(cached&&cached.expires>Date.now())return cached.value;
 const url=new URL(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}`);
 url.search=new URLSearchParams({range,interval:intervals[range],includePrePost:'false'}).toString();
 const response=await fetch(url,{headers:{accept:'application/json','user-agent':'TastyText/1.0'},signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw new Error('Quote provider unavailable');
 const body=await response.json(),result=body.chart?.result?.[0];
 if(body.chart?.error||!result)throw new Error('Ticker unavailable');
 const samples=(result.timestamp??[]).map((timestamp,i)=>({timestamp,price:result.indicators?.quote?.[0]?.close?.[i]})).filter(p=>Number.isFinite(p.price)&&p.price>0&&Number.isFinite(p.timestamp));
 if(!samples.length)throw new Error('No price history available');
 const baseline=range==='1d'?(result.meta?.chartPreviousClose??result.meta?.previousClose):samples[0].price;
 if(!Number.isFinite(baseline)||baseline<=0)throw new Error('Previous close unavailable');
 const value={symbol,prices:samples.map(p=>p.price),labels:samples.map(p=>new Date(p.timestamp*1000).toISOString()),baseline,currency:result.meta?.currency??'USD',asOf:new Date(samples.at(-1).timestamp*1000).toISOString()};
 if(cache.size>=200)cache.delete(cache.keys().next().value);
 cache.set(key,{value,expires:Date.now()+60000});return value;
}
export async function stockPriceHandler(req,res){
 res.setHeader('Content-Type','application/json');
 if(req.method!=='GET'){res.statusCode=405;res.setHeader('Allow','GET');res.end(JSON.stringify({error:'Method not allowed'}));return;}
 const params=new URL(req.url,'http://localhost').searchParams;
 const symbol=params.get('symbol'),range=params.get('range')??'1mo';
 if(!validRange(range)){res.statusCode=400;res.end(JSON.stringify({error:'Invalid stock range'}));return;}
 if(!symbol||! /^[A-Za-z0-9.^=-]{1,20}$/.test(symbol)){res.statusCode=400;res.end(JSON.stringify({error:'Invalid ticker'}));return;}
 try{const data=await fetchStockPrice(symbol,range);res.setHeader('Cache-Control','public, max-age=60');res.end(JSON.stringify(data));}
 catch{res.statusCode=502;res.end(JSON.stringify({error:'Stock prices unavailable'}));}
}
