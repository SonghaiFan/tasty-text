import {tastyFontClass,type TastyFont} from '../fonts.js';
import { useId, type ReactNode } from 'react';
import type { ResolvedEnrichment, SeriesRecord } from '../schema.js';
import { ReactIcon, LucideIcon } from '../react-icons.js';
import { Microchart } from './microchart.js';
import { areaPaths, spotIndices } from '../sparkline-adapter.js';
import { SYMBOLS, TONED_COLORS } from '../registry.js';

export { LucideIcon } from '../react-icons.js';
function colorClass(color: unknown) { return (TONED_COLORS as readonly string[]).includes(String(color)) ? `tasty-color-${color}` : ''; }
function stackColorClass(color:unknown,index:number) { return colorClass([String(color??'blue'),'amber','green','red','muted'][index%5]); }

interface EnrichmentProps { enrichment: ResolvedEnrichment; children?: ReactNode; interactive?: boolean; inspectLabel?: string }

export function Text({ enrichment, children }: EnrichmentProps) {
  const { face, mark, color, size } = enrichment.props;
  const classes = ['tasty-text', tastyFontClass(face as TastyFont), mark === 'highlight' ? 'tasty-highlight' : '', colorClass(color), size === 'small' ? 'tasty-size-small' : ''].filter(Boolean).join(' ');
  return <span className={classes}>{children}</span>;
}

export function Symbol({ enrichment, children }: EnrichmentProps) {
  const { kind, color } = enrichment.props, name = String(enrichment.props.name);
  const mark = kind === 'glyph' && Object.hasOwn(SYMBOLS.glyph,name) ? SYMBOLS.glyph[name as keyof typeof SYMBOLS.glyph] : kind === 'emoji' && name === 'relieved' ? SYMBOLS.emoji.relieved : null;
  return <span className="tasty-symbol"><span aria-hidden="true" className={`tasty-symbol-mark ${colorClass(color)}`}>{kind === 'react-icons' ? <ReactIcon name={String(name)} size={16} aria-hidden="true" /> : kind === 'lucide' ? <LucideIcon name={name} size={16} strokeWidth={1.7} aria-hidden="true" /> : kind === 'glyph' && name === 'circle-check' ? <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="m8 12 3 3 5-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg> : kind === 'icon' && name === 'flask' ? <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M9 3h6M10 3v7L4 20h16L14 10V3M7.5 14h9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg> : mark}</span>{children}</span>;
}

export function Value({ enrichment }: EnrichmentProps) {
  return <span className="tasty-value">{enrichment.label}</span>;
}

export function Meter({ enrichment }: EnrichmentProps) {
  const ratio = typeof enrichment.ratio === 'number' && Number.isFinite(enrichment.ratio) ? enrichment.ratio : 0;
  return <span className="tasty-meter"><span className="tasty-meter-label">{enrichment.label}</span><svg className="tasty-range-chart tasty-color-blue" viewBox="0 0 72 24" preserveAspectRatio="none" aria-hidden="true"><rect x="2" y="6" width="68" height="12" rx="2" fill="currentColor" opacity=".12"/><rect x="2" y="6" width={68 * Math.max(0,Math.min(1,ratio))} height="12" rx="2" fill="currentColor" opacity=".65"/></svg></span>;
}

/** Each null starts a new SVG subpath; isolated finite observations remain visible as dots. */
export function sparklineGeometry(series: SeriesRecord) {
  const width = 72;
  const height = 24;
  const pad = 2;
  const [min, max] = series.domain;
  const points: { x: number; y: number; index: number }[] = [];
  let drawing = false;
  const path: string[] = [];
  series.values.forEach((value, index) => {
    if (value === null) { drawing = false; return; }
    const x = pad + index / Math.max(1, series.values.length - 1) * (width - 2 * pad);
    // Opposite extreme finite endpoints can overflow when subtracted. Halving
    // first preserves their normalized position without clipping observations.
    const extent = max - min;
    const fraction = Number.isFinite(extent) ? (value - min) / extent : (value / 2 - min / 2) / (max / 2 - min / 2);
    const y = height - pad - fraction * (height - 2 * pad);
    points.push({ x, y, index });
    path.push(`${drawing ? 'L' : 'M'}${x.toFixed(3)},${y.toFixed(3)}`);
    drawing = true;
  });
  return { path: path.join(' '), points, width, height };
}

export function describeSeries(series: SeriesRecord): string {
  const values = series.labels.map((label, index) => `${label}: ${series.values[index] === null ? 'missing' : series.values[index]}`).join('; ');
  return `${series.label}. ${series.values.filter(value => value !== null).length} observed values in ${series.values.length} equally spaced ordinal positions.${series.unit?` Unit: ${series.unit}.`:''} Y-domain: ${series.domain[0]} to ${series.domain[1]}. ${values}.`;
}

export function Sparkline({ enrichment, children, interactive, inspectLabel }: EnrichmentProps) {
  const id = useId();
  const series = enrichment.series;
  if (!series) return <span>{children}<span className="tasty-invalid"> [Unavailable series]</span></span>;
  const geometry = sparklineGeometry(series);

  const spots=spotIndices(series.values,enrichment.props.spots??'last');
  return <span className="tasty-sparkline"><span className="tasty-chart-anchor">{children}</span><Microchart series={series} bars={false} width={geometry.width} interactive={interactive} label={inspectLabel??`Inspect ${series.label}`} tooltip={index=><span className="tasty-sparkline-detail"><span>{series.labels[index]}</span><strong>{series.values[index]===null?'—':series.values[index]}{series.values[index]!==null&&series.unit&&<small>{series.unit}</small>}</strong></span>}>
    {active=><svg className={`tasty-sparkline-chart ${colorClass(enrichment.props.color)}`} viewBox={`0 0 ${geometry.width} ${geometry.height}`} preserveAspectRatio="none" role="img" aria-label={series.label} aria-describedby={`${id}-desc`} focusable="false">
      <desc id={`${id}-desc`}>{describeSeries(series)}</desc>
      {enrichment.props.fill==='soft'&&<>
        <defs><linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity=".16" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient></defs>
        {areaPaths(geometry.points,geometry.height-2).map((d,i)=><path key={i} d={d} fill={`url(#${id}-fill)`} />)}
      </>}
      <path d={geometry.path} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
      {geometry.points.filter(point=>spots.includes(point.index)||((point.index===0||series.values[point.index-1]===null)&&(point.index===series.values.length-1||series.values[point.index+1]===null))).map(point=><circle key={point.index} cx={point.x} cy={point.y} r="1.5" fill="currentColor" />)}
      {active!==null&&<line x1={2+active/Math.max(1,series.values.length-1)*(geometry.width-4)} x2={2+active/Math.max(1,series.values.length-1)*(geometry.width-4)} y1="1" y2={geometry.height-1} stroke="currentColor" opacity=".25" strokeWidth=".75" />}
      {geometry.points.filter(point=>point.index===active).map(point=><circle key={point.index} cx={point.x} cy={point.y} r="2" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeOpacity=".14" />)}
    </svg>}
  </Microchart></span>;
}

export { Term } from './term.js';

/** Editorial status is carried by the anchor; color never replaces visible wording. */
export function Badge({ enrichment, children }: EnrichmentProps) {
  const status = ['success','warning','neutral','error','info'].includes(String(enrichment.props.status)) ? enrichment.props.status : 'neutral';
  return <span className={`tasty-badge tasty-badge-${status}`}>{children}</span>;
}

/** One slot per observation, including nulls; signed values share a true zero baseline. */
export function barChartGeometry(series: SeriesRecord,barWidth=4,barSpacing=1) {
  const width=Math.max(1,series.values.length*barWidth+Math.max(0,series.values.length-1)*barSpacing),height=24,pad=2;
  const domain:[number,number]=[Math.min(0,series.domain[0]),Math.max(0,series.domain[1])];
  const [min,max]=domain,extent=max-min;
  const yFor=(value:number)=>height-pad-(Number.isFinite(extent)?(value-min)/extent:(value/2-min/2)/(max/2-min/2))*(height-2*pad);
  const baseline=yFor(0);
  const bars=series.values.flatMap((value,index)=>{
    let positive=0,negative=0;
    return (series.stacks?.[index]??[value]).flatMap((v,segment)=>{
      if(v===null)return [];
      const start=v>=0?positive:negative,end=start+v;if(v>=0)positive=end;else negative=end;
      return [{index,segment,value:v,x:index*(barWidth+barSpacing),y:Math.min(yFor(start),yFor(end)),width:barWidth,height:Math.abs(yFor(start)-yFor(end))}];
    });
  });
  return {width,height,domain,baseline,bars,barWidth,barSpacing};
}

export function BarChart({ enrichment, children, interactive, inspectLabel }: EnrichmentProps) {
  const id = useId();
  const series = enrichment.series;
  if (!series) return <span>{children}<span className="tasty-invalid"> [Unavailable series]</span></span>;
  const geometry = barChartGeometry(series,Number(enrichment.props.barWidth??4),Number(enrichment.props.barSpacing??1));
  const description = `${enrichment.description??describeSeries(series)} Bars use a zero baseline; displayed y-domain ${geometry.domain[0]} to ${geometry.domain[1]}. Missing observations are gaps, not zero.`;
  return <span className="tasty-bars"><span className="tasty-chart-anchor">{children}</span><span className="tasty-bar-viewport"><Microchart series={series} bars width={geometry.width} region={x=>x<0||x>geometry.width?null:Math.min(series.values.length-1,Math.floor(x/(geometry.barWidth+geometry.barSpacing)))} tooltip={series.stacks?i=><><span className="tasty-chart-tooltip-label">{series.labels[i]}</span>{series.stacks![i].map((v,j)=><span key={j} className="tasty-chart-tooltip-row"><span aria-hidden="true" className={`tasty-chart-tooltip-swatch ${stackColorClass(enrichment.props.color,j)}`} /><span>{series.groups?.[j]??`Segment ${j+1}`} · {v===null?'—':v}{series.unit?` ${series.unit}`:''}</span></span>)}</>:undefined} interactive={interactive} label={inspectLabel??`Inspect ${series.label}`}>
    {active=><svg className={`tasty-bar-chart tasty-fixed-bars ${colorClass(enrichment.props.color)}`} style={{width:geometry.width}} viewBox={`0 0 ${geometry.width} ${geometry.height}`} preserveAspectRatio="none" role="img" aria-label={series.label} aria-describedby={`${id}-desc`} focusable="false">
      <desc id={`${id}-desc`}>{description}</desc>
      {geometry.domain[0]<0&&<line x1="0" x2={geometry.width} y1={geometry.baseline} y2={geometry.baseline} stroke="currentColor" strokeWidth=".5" opacity=".25" />}
      {geometry.bars.map(bar=><g key={`${bar.index}-${bar.segment}`} className={series.stacks?stackColorClass(enrichment.props.color,bar.segment):bar.value<0?colorClass(enrichment.props.negativeColor):''} opacity={active===null||active===bar.index?1:.45}>
        {bar.value===0?<line x1={bar.x} x2={bar.x+bar.width} y1={geometry.baseline} y2={geometry.baseline} stroke="currentColor" strokeWidth="1.5" />:<rect x={bar.x} y={bar.y} width={bar.width} height={bar.height} rx={series.stacks?0:0.7} fill="currentColor" />}
      </g>)}
    </svg>}
  </Microchart></span></span>;
}

/** Ring sectors encode a validated portion without rounding its accessible value. */
export function PieChart({enrichment,children,interactive}:EnrichmentProps) {
  const ratio=Math.max(0,Math.min(1,enrichment.ratio ?? 0));
  const id=useId();
  return <span className="tasty-pie"><span className="tasty-chart-anchor">{children}</span><Microchart series={{kind:"series",label:enrichment.anchor,labels:["Share"],values:[ratio*100],domain:[0,100],unit:"%",order:"ordinal",source:""}} width={24} bars interactive={interactive} label={enrichment.anchor} tooltip={()=>enrichment.description??enrichment.label??`${ratio*100}%`} region={()=>0}>{()=> <svg className={`tasty-pie-chart ${colorClass(enrichment.props.color)}`} viewBox="0 0 24 24" role="img" aria-label={enrichment.description ?? enrichment.label} aria-describedby={id}><desc id={id}>{enrichment.description ?? enrichment.label}</desc><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".15" />{ratio===1 ? <circle cx="12" cy="12" r="10" fill="currentColor" /> : ratio>0 ? <path d={`M12 12 L12 2 A10 10 0 ${ratio>.5?1:0} 1 ${12+10*Math.sin(ratio*2*Math.PI)} ${12-10*Math.cos(ratio*2*Math.PI)} Z`} fill="currentColor" /> : null}</svg>}</Microchart></span>;
}
