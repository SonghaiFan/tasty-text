import { useEffect, useSyncExternalStore, type ComponentType } from 'react';
import type { LucideProps } from 'lucide-react';

type Collection = Record<string, ComponentType<LucideProps>>;
export type CustomIcon = ComponentType<{ size?: string | number; className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
const customIcons = new Map<string, CustomIcon>();
let icons: Collection | undefined;
let pending: Promise<void> | undefined;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
const symbol = (name: string) => name.split('-').map(part => part[0].toUpperCase() + part.slice(1)).join('');
export type IconNameStatus = 'known' | 'pending' | 'unknown';
/** Register explicit application-owned icons once at startup, in both client and SSR entry points.
 * Only imported components are included; no optional icon library is bundled by Tasty Text. */
export function registerIcons(collection: string, components: Record<string, CustomIcon>): void {
  if (!/^[a-z][a-z0-9-]*$/.test(collection) || collection === 'lucide') throw new Error('Invalid custom icon collection');
  for (const [name, Icon] of Object.entries(components)) {
    if (!/^[A-Za-z][A-Za-z0-9-]*$/.test(name) || !Icon) throw new Error('Invalid custom icon');
    const key = `${collection}/${name}`;
    if (customIcons.has(key) && customIcons.get(key) !== Icon) throw new Error(`Duplicate custom icon: ${key}`);
  }
  for (const [name, Icon] of Object.entries(components)) customIcons.set(`${collection}/${name}`, Icon);
  for (const listener of listeners) listener();
}
export function iconStatus(name: string): IconNameStatus {
  if (customIcons.has(name)) return 'known';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) return 'unknown';
  return icons ? Object.hasOwn(icons, symbol(name)) ? 'known' : 'unknown' : 'pending';
}
/** Load one shared Lucide collection. Await before server rendering. */
export async function preloadLucideIcons(names: readonly string[] = []): Promise<void> {
  if (names.some(name => iconStatus(name) === 'unknown')) throw new Error('Unknown Lucide icon');
  if (!icons) {
    pending ??= import('lucide-react').then(module => {
      icons = Object.fromEntries(Object.entries(module).filter(([, value]) => typeof value === 'function' || (!!value && typeof value === 'object' && '$$typeof' in value))) as Collection;
      for (const listener of listeners) listener();
    }).finally(() => { pending = undefined; });
    await pending;
  }
  for (const name of names) if (iconStatus(name) !== 'known') throw new Error(`Unknown Lucide icon: ${name}`);
}
export function LucideIcon({ name, size = 24, ...props }: LucideProps & { name: string }) {
  const snapshot = () => customIcons.get(name) ?? (iconStatus(name) === 'known' ? icons![symbol(name)] : undefined);
  const Icon = useSyncExternalStore(subscribe, snapshot, snapshot);
  useEffect(() => { if (iconStatus(name) === 'pending') void preloadLucideIcons([name]).catch(() => {}); }, [name]);
  if (iconStatus(name) === 'unknown') return null;
  return Icon ? <Icon size={size} {...props} /> : <span aria-hidden="true" data-tasty-icon-pending={name} style={{ display: 'inline-block', width: size, height: size, flexShrink: 0 }} />;
}
