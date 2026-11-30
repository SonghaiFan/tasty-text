export const STOCK_RANGES=['1d','5d','1mo','3mo','6mo','ytd','1y','5y','max'] as const;
export type StockRange=typeof STOCK_RANGES[number];
export interface StockQuote {prices:number[];labels:string[];baseline:number;currency:string;asOf:string}
/** Fetch a serializable quote; callers can persist it as frozen component props. */
export async function fetchStockQuote(symbol:string,endpoint='/api/stock-price',signal?:AbortSignal,range:StockRange='1mo'):Promise<StockQuote>{
 const url=`${endpoint}${endpoint.includes('?')?'&':'?'}${new URLSearchParams({symbol,range})}`;
 const response=await fetch(url,{signal});
 if(!response.ok)throw new Error('Stock prices unavailable');
 const quote=await response.json() as StockQuote;
 if(!Array.isArray(quote.prices)||!quote.prices.length||quote.prices.some(p=>!Number.isFinite(p)||p<=0)||!Array.isArray(quote.labels)||quote.labels.length!==quote.prices.length||quote.labels.some(label=>typeof label!=='string')||!Number.isFinite(quote.baseline)||quote.baseline<=0||typeof quote.currency!=='string'||!Number.isFinite(Date.parse(quote.asOf)))throw new Error('Invalid stock quote');
 new Intl.NumberFormat('en-US',{style:'currency',currency:quote.currency});
 return {prices:quote.prices,labels:quote.labels,baseline:quote.baseline,currency:quote.currency,asOf:quote.asOf};
}
