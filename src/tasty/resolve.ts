import {isTastyFont} from './fonts.js';
import {authorName} from './authoring.js';
import { inlineSeries } from './inline-series.js';
import type { Diagnostic, ResolvedEnrichment, ScalarRecord, PortionRecord, SeriesRecord } from './schema.js';
import { isSymbolName, isColor, safeMediaUrl, wikipediaUrl, safeLink } from './registry.js';

/** Upper bound on observations per inline chart. */
export const MAX_SERIES_LENGTH = 500;
const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const nonempty = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
function scalarValid(r: Record<string, unknown>): boolean {
  return finite(r.value) && (r.format === undefined || ['number', 'percent', 'currency'].includes(String(r.format))) &&
    (r.precision === undefined || (Number.isInteger(r.precision) && Number(r.precision) >= 0 && Number(r.precision) <= 6)) &&
    (r.currency === undefined || (typeof r.currency === 'string' && /^[A-Z]{3}$/.test(r.currency))) &&
    (r.format !== 'currency' || typeof r.currency === 'string') && (r.currency === undefined || r.format === 'currency');
}
function portionValid(r: Record<string, unknown>): boolean {
  return finite(r.value) && finite(r.total) && r.total > 0 && r.value >= 0 && r.value <= r.total && (r.unit === undefined || nonempty(r.unit));
}
const SERIES_COMPONENTS: string[] = ['Sparkline','BarChart','Discrete','Tristate','Bullet','BoxPlot'];
export function formatScalar(record: Pick<ScalarRecord,'value'|'format'|'precision'|'currency'>, locale: string): string {
  const options: Intl.NumberFormatOptions = { style: record.format === 'percent' || record.format === 'currency' ? record.format : 'decimal' };
  if (record.precision !== undefined) { options.minimumFractionDigits = record.precision; options.maximumFractionDigits = record.precision; }
  if (record.currency) options.currency = record.currency;
  return new Intl.NumberFormat(locale, options).format(record.value);
}
export function seriesDescription(series: SeriesRecord, locale: string): string {
  if(series.stacks)return `${series.label}: ${series.labels.map((label,i)=>`${label}: ${series.stacks![i].map((v,j)=>`${series.groups?.[j]??`Segment ${j+1}`}: ${v===null?'missing':v}`).join(', ')}`).join('; ')}. Unit: ${series.unit||'unspecified'}. Positive and negative segments stack separately from zero; y-domain ${series.domain.join('–')}.`;
  const number = {format: (value: number) => String(value)};
  return `${series.label}: ${series.labels.map((label,i) => `${label}: ${series.values[i] === null ? 'missing' : number.format(series.values[i]!)}${series.values[i] === null ? '' : ` ${series.unit}`}`).join('; ')}. Ordinal positions; y-domain ${number.format(series.domain[0])}–${number.format(series.domain[1])} ${series.unit}.`;
}
export function resolveEnrichment(enrichment: ResolvedEnrichment, locale: string, diagnostics: Diagnostic[]): ResolvedEnrichment {
  const {component, props:p} = enrichment;
  const fail = (message: string, code='component') => { enrichment.valid = false; diagnostics.push({code,message,severity:'error'}); };
  if (p.color !== undefined && !isColor(p.color)) fail('Color must be default, red, green, blue, amber, or muted.');
  if(component==='BarChart')for(const [key,min,max] of [['barWidth',1,32],['barSpacing',0,16]] as const){if(p[key]!==undefined&&(!Number.isInteger(p[key])||Number(p[key])<min||Number(p[key])>max))fail(`${key} must be an integer from ${min} to ${max}.`);}
  if(component==='Sparkline'){
    if(p.fill!==undefined&&!['none','soft'].includes(String(p.fill)))fail('Line fill must be none or soft.');
    if(p.spots!==undefined&&!['none','last','extrema'].includes(String(p.spots)))fail('Line spots must be none, last, or extrema.');
  }
  if(['BarChart','Tristate'].includes(component)&&p.negativeColor!==undefined&&!isColor(p.negativeColor))fail('Invalid negative bar color.');
  if (['Image','Video','Audio'].includes(component)) {
    if (typeof p.src !== 'string' || !safeMediaUrl(p.src)) fail('Media src requires an HTTP(S) or relative URL.', 'media-url');
    if (p.poster !== undefined && (typeof p.poster !== 'string' || !safeMediaUrl(p.poster))) fail('Video poster requires an HTTP(S) or relative URL.', 'media-url');
    if (component === 'Image' && !nonempty(p.alt)) fail('Image requires nonempty alt text.');
    if (p.caption !== undefined && !nonempty(p.caption)) fail('Media caption must be nonempty.');
    if (component === 'Audio' && ((p.start !== undefined && (typeof p.start !== 'number' || !Number.isFinite(p.start) || p.start < 0)) || (p.end !== undefined && (typeof p.end !== 'number' || !Number.isFinite(p.end) || p.end <= (typeof p.start === 'number' ? p.start : 0))))) fail('Audio start and end must be finite seconds, with 0 ≤ start < end.', 'media-clip');
    enrichment.description = `${enrichment.anchor}: ${component} ${String(p.src)}${p.alt ? `. Alt: ${p.alt}` : ''}${p.caption ? `. ${p.caption}` : ''}${p.poster ? `. Poster: ${p.poster}` : ''}${component === 'Audio' && (p.start !== undefined || p.end !== undefined) ? `. Clip: ${p.start ?? 0}s–${p.end !== undefined ? `${p.end}s` : 'end'}` : ''}`;
  } else if (component === 'Wikipedia') {
    if(!wikipediaUrl(p.url)) fail('Wikipedia requires an HTTPS Wikipedia article URL.');
    if(!nonempty(p.summary)) fail('Wikipedia requires an author-supplied summary.');
    if(p.title!==undefined&&!nonempty(p.title)) fail('Wikipedia title must be nonempty.');
    if(p.image!==undefined&&(typeof p.image!=='string'||!safeMediaUrl(p.image))) fail('Wikipedia image requires a safe media URL.');
    if(p.attribution!==undefined&&!['wikipedia','edited','author'].includes(String(p.attribution))) fail('Invalid Wikipedia attribution.');
    if(p.fetchedAt!==undefined&&(typeof p.fetchedAt!=='string'||!/^\d{4}-\d{2}-\d{2}T/.test(p.fetchedAt)||!Number.isFinite(Date.parse(p.fetchedAt)))) fail('Invalid Wikipedia retrieval date.');
    if(p.revision!==undefined&&(typeof p.revision!=='string'||!/^\d{1,20}$/.test(p.revision))) fail('Invalid Wikipedia revision.');
    if(p.imageSource!==undefined&&(typeof p.imageSource!=='string'||!safeLink(p.imageSource)||!p.imageSource.startsWith('https://'))) fail('Invalid Wikipedia image source.');
    enrichment.description = `${p.summary} Wikipedia: ${p.url}${p.fetchedAt?`. Retrieved: ${p.fetchedAt}`:''}${p.revision?`. Revision: ${p.revision}`:''}${p.attribution==='wikipedia'||p.attribution==='edited'?'. Text: CC BY-SA 4.0.':''}${p.attribution==='edited'?' Author edited.':''}${p.imageSource?`. Image credits: ${p.imageSource}`:''}`;
  } else if (component === 'Text') {
    if (p.face !== undefined && !isTastyFont(p.face)) fail('Text face must be a built-in Tasty Text font.');
    if (p.mark !== undefined && p.mark !== 'highlight') fail('Text mark must be highlight.');
    if (p.size !== undefined && !['small','normal'].includes(String(p.size))) fail('Text size must be small or normal.');
  } else if (component === 'Badge') {
    if (!['success','warning','neutral','error','info'].includes(String(p.status))) fail('Status requires status success, warning, neutral, error, or info.');
  } else if (component === 'Symbol') {
    if (!isSymbolName(p.kind, p.name)) fail('Icon requires a registered kind and name.');
  } else if (component === 'Term') {
    if (!nonempty(p.definition)) fail('Term requires a nonempty string definition.');
    else enrichment.description = p.definition;
  } else {
    let record: ScalarRecord | PortionRecord | SeriesRecord | undefined;
    if (SERIES_COMPONENTS.includes(component)) {
      try { record=inlineSeries(p,enrichment.anchor,component,MAX_SERIES_LENGTH); }
      catch(error){fail(error instanceof Error?error.message:'Invalid inline series.');}
    } else if (component === 'Value') {
      if (!scalarValid(p)) fail('Value requires a finite number and supported formatting; precision is 0–6 and currency requires an uppercase three-letter code.');
      else record = {kind:'scalar', label:'Value', source:'', ...p} as ScalarRecord;
    } else {
      if (!portionValid(p)) fail(`${authorName(component)} requires finite values, positive total, and 0 ≤ value ≤ total.`);
      else record = {kind:'portion', label:enrichment.anchor || authorName(component), source:'', ...p} as PortionRecord;
    }
    if (record) {
      if (component === 'Value' && record.kind === 'scalar') enrichment.label = formatScalar(record,locale);
      else if ((component === 'Meter' || component === 'PieChart') && record.kind === 'portion') {
        enrichment.ratio = record.value / record.total;
        const number = new Intl.NumberFormat(locale, {maximumSignificantDigits:21});
        enrichment.label = `${number.format(record.value)} of ${number.format(record.total)}${record.unit ? ` ${record.unit}` : ''} (${new Intl.NumberFormat(locale,{style:'percent',maximumFractionDigits:1}).format(enrichment.ratio)})`;
        if (component === 'PieChart') enrichment.description = `${record.label}: ${String(record.value)} of ${String(record.total)}${record.unit ? ` ${record.unit}` : ''}; ${enrichment.label}.`;
      } else if (SERIES_COMPONENTS.includes(component) && record.kind === 'series') {
        enrichment.series = record;
        if(component==='Bullet' && (record.values.length<3 || record.domain[0]!==0 || record.values.some(v=>v!==null&&v<0) || record.values.slice(2).some((v,i,a)=>v===null||v<=0||(i>0&&v>=a[i-1]!)))) fail('Bullet requires a zero-based domain and [target, performance, ...strictly descending positive ranges]; only target/performance may be null.');
        if(component==='BoxPlot' && record.values.every(v=>v===null)) fail('Box requires at least one observed value.');
        enrichment.description = seriesDescription(record,locale) + (component === 'BarChart' ? ` Bars use a zero baseline; displayed y-domain ${Math.min(0,record.domain[0])}–${Math.max(0,record.domain[1])} ${record.unit}. Missing observations are gaps, not zero.` : '');
        if (component === 'Sparkline' && record.values.filter(finite).length < 2) diagnostics.push({code:'no-trend-data',message:'Fewer than two finite observations: no trend line is shown.',severity:'warning'});
      } else fail(`${authorName(component)} cannot use ${record.kind} data.`, 'data-kind');
    }
  }
  return enrichment;
}
