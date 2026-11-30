'use client';
/** tasty-text: author components for React and standard MDX (same as tasty-text/mdx),
 * plus icon, link-preview, Wikipedia and stock helpers. */
export * from './mdx.js';

export { ReactIcon, LucideIcon, preloadReactIcons, preloadLucideIcons, reactIconStatus } from './react-icons.js';
export type { IconNameStatus } from './react-icons.js';
/** About 0.9 MB of names: import only in icon pickers. */
export { REACT_ICON_NAMES, REACT_ICON_SETS } from './react-icons-names.js';
export type { ReactIconSet } from './react-icons-names.js';
export { LUCIDE_ICON_NAMES } from './lucide-names.js';

export { fetchWikipediaPreview, wikipediaArticle } from './wikipedia-api.js';
export type { WikipediaSnapshot } from './wikipedia-api.js';
