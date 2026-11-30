import type { ComponentName } from './schema.js';

/** Accepted props per internal component. */
export const COMPONENT_PROPS: Record<ComponentName, readonly string[]> = {
  Discrete: ['values','labels','unit','domain','source','color'], Tristate: ['values','labels','unit','domain','source','color','negativeColor'], Bullet: ['values','labels','unit','domain','source','color'], BoxPlot: ['values','labels','unit','domain','source','color'],
  Wikipedia: ['url','title','summary','image','imageSource','fetchedAt','revision','attribution'],
  PieChart: ['value','total','unit','color'], Image: ['src','alt','caption'], Video: ['src','poster','caption'], Audio: ['src','caption','start','end'],
  Text: ['face', 'mark', 'color', 'size'], Symbol: ['kind', 'name', 'color'],
  Value: ['value', 'format', 'precision', 'currency'],
  Meter: ['value', 'total', 'unit'], Sparkline: ['values','labels','unit','domain','source', 'color', 'fill', 'spots'], BarChart: ['groups','barWidth','barSpacing','values','labels','unit','domain','source', 'color', 'negativeColor'], Badge: ['status'], Term: ['definition'],
};
import { reactIconStatus } from './react-icons.js';
export { LUCIDE_ICON_NAMES } from './lucide-names.js';
/** Fixed fallback marks. React Icons and Lucide names are checked by their lazily loaded collections. */
export const SYMBOLS = {
  glyph: { check: '✓', 'circle-check': '⊙', warning: '⚠', 'trend-up': '↗', 'trend-down': '↘', star: '★', 'arrow-right': '→' }, emoji: { relieved: '😌' }, icon: { flask: '⚗' },
} as const;
export const SYMBOL_KINDS = ['react-icons', 'lucide', ...Object.keys(SYMBOLS)] as const;
/** False for unregistered names. A well-formed name in a collection that has not loaded yet is accepted;
 * call preloadReactIcons/preloadLucideIcons first for exact validation. */
export function isSymbolName(kind: unknown, name: unknown): boolean {
  if (typeof kind !== 'string' || typeof name !== 'string') return false;
  if (kind === 'react-icons') return reactIconStatus(name) !== 'unknown';
  if (kind === 'lucide') return reactIconStatus(`lucide/${name}`) !== 'unknown';
  return Object.hasOwn(SYMBOLS, kind) && Object.hasOwn(SYMBOLS[kind as keyof typeof SYMBOLS], name);
}
/** Author-facing palette. "default" inherits the surrounding text color. */
export const TONED_COLORS = ['red','green','blue','amber','muted'] as const;
export const COLORS = ['default', ...TONED_COLORS] as const;
export function isColor(value: unknown): boolean { return (COLORS as readonly string[]).includes(String(value)); }
/** Explicit schemes plus ordinary relative/fragment links; no protocol-relative URLs. */
export function safeLink(value: string): boolean {
  if (!value || /[\u0000-\u0020\u007f\\]/u.test(value) || value.startsWith('//')) return false;
  const scheme = /^([a-z][a-z\d+.-]*):/i.exec(value);
  return !scheme || ['https', 'http', 'mailto'].includes(scheme[1].toLowerCase());
}

export function safeMediaUrl(value:string):boolean {
  if (!safeLink(value)) return false;
  const scheme=/^([a-z][a-z\d+.-]*):/i.exec(value);
  if (!scheme) return true;
  if (!['http','https'].includes(scheme[1].toLowerCase())) return false;
  try { return !!new URL(value).hostname && /^https?:\/\//i.test(value); } catch { return false; }
}

export function wikipediaUrl(value:unknown):boolean {try{const url=new URL(String(value));return url.protocol==='https:'&&!url.username&&!url.password&&/^[a-z][a-z0-9-]*\.wikipedia\.org$/.test(url.hostname)&&url.pathname.startsWith('/wiki/')&&url.pathname.length>6;}catch{return false;}}
