'use client';
/** tasty-text: author components for React and standard MDX (same as tasty-text/mdx),
 * plus icon, link-preview, Wikipedia and stock helpers. */
export * from './mdx.js';

export { LucideIcon, preloadLucideIcons, iconStatus, registerIcons } from './icons.js';
export type { IconNameStatus, CustomIcon } from './icons.js';
export { LUCIDE_ICON_NAMES } from './lucide-names.js';

export { fetchWikipediaPreview, wikipediaArticle } from './wikipedia-api.js';
export type { WikipediaSnapshot } from './wikipedia-api.js';
