import { useEffect, useSyncExternalStore, type ComponentType } from 'react';
import type { IconBaseProps } from 'react-icons';
import { REACT_ICON_LOADERS } from './react-icons-loaders.js';

/* Icon names are validated against the collection module itself, loaded on demand.
 * No icon-name catalog ships with the components: until a collection loads, a
 * well-formed name is "pending"; afterwards it is exactly "known" or "unknown". */
type Collection = Record<string, ComponentType<Record<string, unknown>>>;
const loaders: Record<string, () => Promise<Record<string, unknown>>> = { ...REACT_ICON_LOADERS, lucide: () => import('lucide-react') };
const loaded = new Map<string, Collection>();
const pending = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
const component = (value: unknown) => typeof value === 'function' || (!!value && typeof value === 'object' && '$$typeof' in value);
const pascal = (kebab: string) => kebab.split('-').map(part => part[0].toUpperCase() + part.slice(1)).join('');

/** Split "fa6/FaHeart" (or internal "lucide/arrow-right") into a registered collection and export. */
function parse(name: string): { set: string; symbol: string } | null {
  const slash = name.indexOf('/');
  if (slash < 1) return null;
  const set = name.slice(0, slash), rest = name.slice(slash + 1);
  if (!Object.hasOwn(loaders, set)) return null;
  if (set === 'lucide') return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(rest) ? { set, symbol: pascal(rest) } : null;
  return /^[A-Z][A-Za-z0-9]*$/.test(rest) ? { set, symbol: rest } : null;
}

export type IconNameStatus = 'known' | 'pending' | 'unknown';
/** Synchronous check. Exact once the collection has loaded (see preloadReactIcons). */
export function reactIconStatus(name: string): IconNameStatus {
  const parsed = parse(name);
  if (!parsed) return 'unknown';
  const collection = loaded.get(parsed.set);
  if (!collection) return 'pending';
  return Object.hasOwn(collection, parsed.symbol) ? 'known' : 'unknown';
}

function load(set: string): Promise<void> {
  if (loaded.has(set)) return Promise.resolve();
  if (!pending.has(set)) {
    const request = loaders[set]().then(module => {
      loaded.set(set, Object.fromEntries(Object.entries(module).filter(entry => component(entry[1]))) as Collection);
      for (const listener of listeners) listener();
    }).finally(() => { pending.delete(set); });
    pending.set(set, request);
  }
  return pending.get(set)!;
}

/** Load just the collections used by a document, and verify every name. Await before server rendering. */
export async function preloadReactIcons(names: readonly string[]): Promise<void> {
  for (const name of names) if (!parse(name)) throw new Error(`Unknown React icon: ${name}`);
  await Promise.all([...new Set(names.map(name => parse(name)!.set))].map(load));
  for (const name of names) if (reactIconStatus(name) !== 'known') throw new Error(`Unknown React icon: ${name}`);
}

/** Lucide names in kebab case, e.g. "arrow-right". Await before server rendering. */
export function preloadLucideIcons(names: readonly string[] = []): Promise<void> {
  return preloadReactIcons(names.length ? names.map(name => `lucide/${name}`) : []).then(() => load('lucide'));
}

function useIcon(name: string) {
  const parsed = parse(name);
  const snapshot = () => parsed ? loaded.get(parsed.set)?.[parsed.symbol] : undefined;
  const Icon = useSyncExternalStore(subscribe, snapshot, snapshot);
  const status = useSyncExternalStore(subscribe, () => reactIconStatus(name), () => reactIconStatus(name));
  useEffect(() => { if (parsed && status === 'pending') void load(parsed.set).catch(() => { /* The visible text remains usable offline. */ }); }, [name, status]);
  return { Icon, status };
}

/** A React Icons name, e.g. fa6/FaHeart or lu/LuCheck. Renders nothing for unknown names. */
export function ReactIcon({ name, ...props }: IconBaseProps & { name: string }) {
  const { Icon, status } = useIcon(name);
  if (status === 'unknown') return null;
  return Icon ? <Icon {...props} data-tasty-icon={name} /> : <span aria-hidden="true" data-tasty-icon-pending={name} style={{ display: 'inline-block', width: props.size || '1em', height: props.size || '1em', flexShrink: 0 }} />;
}

/** A Lucide icon by kebab-case name, loaded with the lucide-react package on first use. */
export function LucideIcon({ name, size = 24, ...props }: { name: string; size?: number | string; strokeWidth?: number; className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }) {
  const { Icon, status } = useIcon(`lucide/${name}`);
  if (status === 'unknown') return null;
  return Icon ? <Icon size={size} {...props} /> : <span aria-hidden="true" data-tasty-icon-pending={`lucide/${name}`} style={{ display: 'inline-block', width: size, height: size, flexShrink: 0 }} />;
}
