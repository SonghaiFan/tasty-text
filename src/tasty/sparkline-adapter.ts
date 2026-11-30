/** Adapted from jQuery Sparkline chart-line.js / chart-bar.js / chart-box.js / utils.js.
 * Copyright (c) 2012 Splunk Inc. BSD-3-Clause; see THIRD_PARTY_NOTICES.md.
 * Port: typed SVG coordinates, explicit missing positions, no jQuery/Canvas.
 */
export interface ChartPoint {x:number;y:number;index:number}
export function regionAt(x:number, width:number, count:number, bars=false, pad=2):number|null {
  if(!Number.isFinite(x)||count<1||width<=0||x<0||x>width)return null;
  if(bars)return Math.min(count-1,Math.max(0,Math.floor((x-pad)/((width-2*pad)/count))));
  // Upstream line regions meet halfway between adjacent x coordinates.
  if(count===1)return 0;
  const step=(width-2*pad)/(count-1);
  for(let i=count-1;i>=0;i--){
    const start=i===0?0:pad+(i-.5)*step,end=i===count-1?width:pad+(i+.5)*step;
    if(x>=start&&x<=end)return i;
  }
  return null;
}
export function areaPaths(points:ChartPoint[],baseline:number):string[] {
  const segments:ChartPoint[][]=[];
  for(const point of points){const last=segments.at(-1);if(!last||last.at(-1)!.index!==point.index-1)segments.push([point]);else last.push(point);}
  return segments.filter(segment=>segment.length>1).map(segment=>`M${segment[0].x},${baseline} ${segment.map(p=>`L${p.x},${p.y}`).join(' ')} L${segment.at(-1)!.x},${baseline} Z`);
}
export function spotIndices(values:(number|null)[],mode:unknown):number[] {
  const finite=values.flatMap((value,index)=>value===null?[]:[{value,index}]);
  if(mode==='none'||!finite.length)return [];
  const last=finite.at(-1)!.index;
  if(mode!=='extrema')return [last];
  const min=finite.reduce((a,b)=>a.value<=b.value?a:b),max=finite.reduce((a,b)=>a.value>=b.value?a:b);
  return [...new Set([min.index,max.index,last])];
}

/** Upstream utils.js quartiles and chart-box.js Tukey fences; missing values excluded. */
export function boxSummary(input:(number|null)[]) {
 const values=input.filter((v):v is number=>v!==null).sort((a,b)=>a-b);
 if(!values.length)return null;
 const average=(a:number,b:number)=>a/2+b/2;
 const quartile=(q:number)=>{
  if(values.length===1)return values[0];
  if(q===2){const n=Math.floor(values.length/2);return values.length%2?values[n]:average(values[n-1],values[n]);}
  const n=(values.length*q+(values.length%2?q:2))/4;
  return n%1?average(values[Math.floor(n)],values[Math.floor(n)-1]):values[n-1];
 };
 const q1=quartile(1),median=quartile(2),q3=quartile(3),iqr=q3-q1;
 const inside=values.filter(v=>v>=q1-1.5*iqr&&v<=q3+1.5*iqr);
 return {q1,median,q3,low:inside[0],high:inside.at(-1)!,outliers:values.filter(v=>v<q1-1.5*iqr||v>q3+1.5*iqr),count:values.length};
}
/** Avoid overflow when a declared domain spans both finite extremes. */
export function normalized(value:number,domain:[number,number]) {
 const [min,max]=domain,extent=max-min;
 return Number.isFinite(extent)?(value-min)/extent:(value/2-min/2)/(max/2-min/2);
}
