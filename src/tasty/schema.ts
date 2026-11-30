/** Internal renderer names. Authors write the tags in authoring.ts (e.g. Sparkline is <Line>). */
export type ComponentName = 'Wikipedia' | 'Text' | 'Symbol' | 'Value' | 'Meter' | 'Discrete' | 'Tristate' | 'Bullet' | 'BoxPlot' | 'Sparkline' | 'BarChart' | 'Badge' | 'PieChart' | 'Image' | 'Video' | 'Audio' | 'Term';
export interface Diagnostic { code:string; message:string; severity:'error'|'warning' }
export interface ScalarRecord { kind:'scalar'; label:string; value:number; format?:'number'|'percent'|'currency'; precision?:number; currency?:string; source:string }
export interface PortionRecord { kind:'portion'; label:string; value:number; total:number; unit?:string; source:string }
export interface SeriesRecord { kind:'series'; label:string; unit:string; order:'ordinal'; labels:string[]; values:(number|null)[]; stacks?:(number|null)[][]; groups?:string[]; domain:[number,number]; source:string }
/** String/number literals, or series arrays passed as React props. */
export type EnrichmentPropValue = string | number | readonly (string | number | null | readonly (number | null)[])[];
export type EnrichmentProps = Record<string, EnrichmentPropValue>;
/** A component's props after validation, with derived label, ratio, series and accessible description. */
export interface ResolvedEnrichment { component:ComponentName; props:EnrichmentProps; anchor:string; label?:string; series?:SeriesRecord; ratio?:number; description?:string; valid:boolean }
