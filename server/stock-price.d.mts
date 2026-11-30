import type {IncomingMessage,ServerResponse} from 'node:http';
export interface StockQuote {symbol:string;prices:number[];labels:string[];baseline:number;currency:string;asOf:string}
export function fetchStockPrice(symbol:string,range?:'1d'|'5d'|'1mo'|'3mo'|'6mo'|'ytd'|'1y'|'5y'|'max'):Promise<StockQuote>;
export function stockPriceHandler(req:IncomingMessage,res:ServerResponse):Promise<void>;
