import {useId,type ReactNode} from 'react';
import type {ResolvedEnrichment} from '../schema.js';
import {Microchart} from './microchart.js';
import {boxSummary,normalized} from '../sparkline-adapter.js';

/** SVG ports of upstream discrete/tristate/bullet/box renderers; see THIRD_PARTY_NOTICES.md. */
export function Microvisualization({enrichment,children,interactive=true}:{enrichment:ResolvedEnrichment;children?:ReactNode;interactive?:boolean}) {
 const id=useId(),s=enrichment.series;
 if(!s)return <span>{children}</span>;
 const type=enrichment.component,slot=68/s.values.length,x=(v:number)=>2+normalized(v,s.domain)*68;
 const box=type==='BoxPlot'?boxSummary(s.values):null;
 const summary=box?`Q1 ${box.q1} · Median ${box.median} · Q3 ${box.q3}\nWhiskers ${box.low}–${box.high} ${s.unit}\n${box.count} observed · ${s.values.length-box.count} missing${box.outliers.length?` · Outliers: ${box.outliers.slice(0,6).join(', ')}${box.outliers.length>6?` … (+${box.outliers.length-6})`:''}`:''}`:'';
 const region=type==='BoxPlot'?()=>0:type==='Bullet'?(px:number,py:number)=>{
  if(s.values[0]!==null&&Math.abs(px-x(s.values[0]))<3)return 0;
  if(s.values[1]!==null&&py>=.3&&py<=.7&&px<=x(s.values[1]))return 1;
  for(let i=s.values.length-1;i>=2;i--)if(px<=x(s.values[i]!))return i;
  return null;
 }:undefined;
 return <span className="tasty-bars"><span className="tasty-chart-anchor">{children}</span><Microchart series={s} bars width={72} interactive={interactive} label={`${type}: ${s.label}`} region={region} tooltip={box?()=>summary:type==='Tristate'?i=>`${s.labels[i]} · ${s.values[i]===null?'Missing':s.values[i]===0?'Zero':s.values[i]!>0?'Positive':'Negative'} (${s.values[i]??'—'} ${s.unit})`:undefined}>
 {active=><svg className={`tasty-bar-chart tasty-idiom ${type==='Bullet'||type==='BoxPlot'?'tasty-range-chart':''} tasty-color-${enrichment.props.color??'blue'}`} viewBox="0 0 72 24" preserveAspectRatio="none" role="img" aria-label={s.label} aria-describedby={id}>
 <desc id={id}>{s.label}: {summary||enrichment.description}</desc>
 {(type==='Discrete'||type==='Tristate')&&s.values.map((v,i)=>v===null?null:type==='Discrete'?<line key={i} x1={2+(i+.5)*slot} x2={2+(i+.5)*slot} y1={2+(1-normalized(v,s.domain))*14} y2={8+(1-normalized(v,s.domain))*14} stroke="currentColor" strokeWidth="1.5" opacity={active===null||active===i?1:.4}/>:<rect key={i} x={2+i*slot+slot*.15} width={slot*.7} y={v>0?2:v<0?13:11} height={v===0?2:9} rx=".7" className={`tasty-color-${v<0?enrichment.props.negativeColor??'red':v===0?'muted':enrichment.props.color??'green'}`} fill="currentColor" opacity={active===null||active===i?1:.4}/>)}
 {type==='Bullet'&&<>
 {s.values.slice(2).map((v,i)=><rect key={i} x="2" y="6" width={x(v!)-2} height="12" rx="2" fill="currentColor" opacity={active===i+2?.35:.12+i*.07}/>)}
 {s.values[1]!==null&&<rect x="2" y="8" width={x(s.values[1])-2} height="8" fill="currentColor" opacity={active===null||active===1?.65:.45}/>}
 {s.values[0]!==null&&<line x1={x(s.values[0])} x2={x(s.values[0])} y1="4" y2="20" strokeLinecap="round" stroke="currentColor" strokeWidth={active===0?2.5:1.5}/>}
 </>}
 {box&&<g>
 <rect x="2" y="6" width="68" height="12" rx="2" fill="currentColor" opacity=".12"/>
 <path d={`M${x(box.low)},12 H${x(box.high)} M${x(box.low)},7 V17 M${x(box.high)},7 V17`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
 <rect x={x(box.q1)} y="6" width={Math.max(.5,x(box.q3)-x(box.q1))} height="12" rx="2" fill="currentColor" fillOpacity={active===null?.35:.5}/>
 <line x1={x(box.median)} x2={x(box.median)} y1="4" y2="20" strokeLinecap="round" stroke="currentColor" strokeWidth="1.5"/>
 {box.outliers.map((v,i)=><circle key={i} cx={x(v)} cy="12" r="1.4" fill="currentColor"/>)}
 </g>}
 </svg>}
 </Microchart></span>;
}
export const Discrete=Microvisualization,Tristate=Microvisualization,Bullet=Microvisualization,BoxPlot=Microvisualization;
