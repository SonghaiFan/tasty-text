'use client';
import {Microchart} from './components/microchart.js';
import {fetchStockQuote,type StockRange} from './stock-quote.js';
import {useEffect, useState, type CSSProperties} from 'react';

export interface StockPriceProps {
 symbol:string;
 /** History preset. Default: 1mo. Saved prices are never resampled. */
 range?:StockRange;
 /** Chart idiom; both use the same return baseline. */
 idiom?:'horizon'|'sparkline';
 /** Width of the chart strip only. Numbers are pixels; CSS lengths are also supported. */
 width?:CSSProperties['width'];
 /** Freeze renders saved props; live fetches and refreshes every minute. */
 mode?:'freeze'|'live';
 /** Timestamp of the saved market observation, not the render time. */
 asOf?:string;
 /** Chronological, positive prices. Samples occupy equal trading-time intervals. */
 prices?:readonly number[];
 /** Same-origin server endpoint; used only when prices are omitted. */
 endpoint?:string;
 /** Optional timestamps or labels, one per price. */
 labels?:readonly string[];
 /** Defaults to the first sample. Set previous close for daily returns. */
 baseline?:number;
 currency?:string;
 scale?:'normal'|'fibonacci';
 /** Shared maximum absolute percentage return when comparing stocks. */
 max?:number;
 className?:string;
 style?:CSSProperties;
}

/** Four folded bands adapted from frankie-stocks' HorizonRow. */
export function stockBands(prices:readonly number[], baseline:number, scale:'normal'|'fibonacci', max?:number){
 const returns=prices.map(price=>100*(price/baseline-1));
 const extent=max??Math.max(...returns.map(Math.abs),0.0001);
 const limits=(scale==='fibonacci'?[0,.236,.382,.618,1]:[0,.25,.5,.75,1]).map(v=>v*extent);
 return [1,-1].flatMap(sign=>limits.slice(0,-1).map((low,band)=>{
  const edge=sign===1?24:0;
  const points=returns.map((value,i)=>{
   const height=Math.min(1,Math.max(0,(sign*value-low)/(limits[band+1]-low)))*24;
   return `${i/(prices.length-1)*120},${edge-sign*height}`;
  });
  return {sign,band,d:`M0,${edge} L${points.join(' L')} L120,${edge} Z`};
 }));
}

/** Format provider timestamps without reinterpreting author-written labels. */
export function stockTimeLabel(label:string){
 if(!/^\d{4}-\d{2}-\d{2}(T|$)/.test(label)||!Number.isFinite(Date.parse(label)))return label;
 const date=new Date(label);
 const day=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(date);
 if(!label.includes('T'))return day;
 const time=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'UTC'}).format(date);
 return `${day} · ${time} UTC`;
}

/** Include the reference price in the domain so its line is always visible. */
export function stockSparkline(prices:readonly number[],baseline:number){
 const low=Math.min(baseline,...prices),high=Math.max(baseline,...prices);
 const y=(value:number)=>high===low?12:22-(value-low)/(high-low)*20;
 return {
  referenceY:y(baseline),
  points:prices.map((price,index)=>`${prices.length===1?60:index/(prices.length-1)*120},${y(price)}`).join(' '),
  lastY:y(prices[prices.length-1]),
 };
}

function StockPriceChart({symbol,prices,labels,baseline=prices[0],currency='USD',scale='normal',idiom='horizon',max,width='5em',className,style}:StockPriceProps & {prices:readonly number[]}){
 const [active,setActive]=useState<number|null>(null);
 if(!prices.length||prices.some(p=>!Number.isFinite(p)||p<=0)||!Number.isFinite(baseline)||baseline<=0)
  throw new Error('StockPrice: prices and baseline must be positive finite numbers.');
 if(labels&&labels.length!==prices.length)throw new Error('StockPrice: labels must match prices.');
 if(max!==undefined&&(!Number.isFinite(max)||max<=0))throw new Error('StockPrice: max must be positive and finite.');
 const spark=idiom==='sparkline'?stockSparkline(prices,baseline):null;
 const index=Math.min(active??prices.length-1,prices.length-1);
 const price=prices[index],change=100*(price/baseline-1);
 const money=new Intl.NumberFormat('en-US',{style:'currency',currency}).format(price);
 const percent=`${change>0?'+':''}${change.toFixed(2)}%`;
 return <span className={['tasty-stock',className].filter(Boolean).join(' ')} style={style}>
  <span className="tasty-stock-symbol">{symbol}</span>
  <span className="tasty-stock-chart" style={{width}}>
   <Microchart series={{kind:'series',label:symbol,labels:labels?[...labels]:prices.map((_,i)=>`Sample ${i+1}`),values:[...prices],domain:[Math.min(...prices),Math.max(...prices)],unit:currency,order:'ordinal',source:''}} bars={false} width={120} label={`Inspect ${symbol} price history`} onActiveChange={setActive} tooltip={i=>{
    const value=prices[i],change=100*(value/baseline-1);
    const format=new Intl.NumberFormat('en-US',{style:'currency',currency});
    return <span className="tasty-stock-detail"><span>{stockTimeLabel(labels?.[i]??`Observation ${i+1}`)}</span><strong>{symbol} · {format.format(value)} <span>{change>0?'+':''}{change.toFixed(2)}%</span></strong><span>Compared with {format.format(baseline)}</span></span>;
   }}>{selected=> <>
   <svg viewBox="0 0 120 24" preserveAspectRatio="none" aria-hidden="true">
    {idiom==='horizon'&&prices.length>1&&stockBands(prices,baseline,scale,max).map(({d,sign,band})=><path key={`${sign}:${band}`} d={d} fill={sign>0?'var(--tasty-stock-up)':'var(--tasty-stock-down)'} fillOpacity={.18+.5*(band+1)/4}/>)}
    {spark?<>
     <line x1="0" x2="120" y1={spark.referenceY} y2={spark.referenceY} stroke="currentColor" strokeDasharray="3 3" opacity=".4" vectorEffect="non-scaling-stroke"/>
     <polyline points={spark.points} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/>
     <circle cx={prices.length===1?60:119} cy={spark.lastY} r="1.5" fill="currentColor"/>
    </>:<line x1="0" x2="120" y1="23.5" y2="23.5" stroke="currentColor" opacity=".15"/>}
    {selected!==null&&prices.length>1&&<line x1={selected/(prices.length-1)*120} x2={selected/(prices.length-1)*120} y1="0" y2="24" stroke="currentColor"/>}
   </svg>
   </>}</Microchart>
  </span>
  <span className="tasty-stock-quote"><span>{money}</span><span className="tasty-stock-change" data-direction={change>0?'up':change<0?'down':'flat'}>{percent}</span></span>
 </span>;
}

export function StockPrice(props:StockPriceProps){
 const live=props.mode==='live';
 const range=props.range??'1mo';
 const endpoint=props.endpoint??'/api/stock-price';
 const key=`${endpoint}:${props.symbol}:${range}`;
 const [result,setResult]=useState<{key:string;quote?:Awaited<ReturnType<typeof fetchStockQuote>>;error?:boolean}>();
 const [attempt,setAttempt]=useState(0);
 useEffect(()=>{
  if(!live)return;
  const controller=new AbortController();
  let timer:ReturnType<typeof setTimeout>;
  setResult(undefined);
  async function refresh(){
   try{
    const quote=await fetchStockQuote(props.symbol,endpoint,controller.signal,range);
    if(!controller.signal.aborted)setResult({key,quote});
   }catch{if(!controller.signal.aborted)setResult({key,error:true});}
   if(!controller.signal.aborted)timer=setTimeout(refresh,60000);
  }
  void refresh();
  return ()=>{controller.abort();clearTimeout(timer);};
 },[key,endpoint,props.symbol,range,live,attempt]);
 const current=result?.key===key?result:undefined;
 if(live&&!current?.quote)return <span className="tasty-stock" role="status">{props.symbol} {current?.error?<><span>price unavailable</span> <button type="button" onClick={()=>setAttempt(n=>n+1)}>Retry</button></>:<span>loading…</span>}</span>;
 const quote=live?current?.quote:undefined;
 const prices=quote?.prices??props.prices;
 if(!prices)return <span className="tasty-stock" role="status">{props.symbol} · snapshot needed</span>;
 const asOf=quote?.asOf??props.asOf;
 return <span className="tasty-stock-observation"><StockPriceChart {...props} prices={prices} baseline={quote?.baseline??props.baseline} currency={quote?.currency??props.currency} labels={quote?.labels??props.labels}/>{asOf&&<small className="tasty-stock-asof"><time dateTime={asOf} title={asOf} aria-label={`Market observation: ${asOf}`}>{new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(asOf))}</time></small>}</span>;
}
