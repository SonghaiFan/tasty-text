import standardMDX from '../../docs/MDX.md?raw';
import components from '../../docs/COMPONENTS.md?raw';
import authoring from '../../docs/AUTHORING.md?raw';
import typography from '../../docs/TYPOGRAPHY.md?raw';
export const pages = [
 {id:'mdx',label:'Standard MDX',group:'LEARN',description:'A little more Markdown. A little more taste.',content:standardMDX},
 {id:'authoring',label:'Writing with components',group:'LEARN',description:'Small additions, ordinary props.',content:authoring},
 {id:'components',label:'Components',group:'REFERENCE',description:'A small, composable vocabulary.',content:components},
 {id:'typography',label:'Typography',group:'REFERENCE',description:'Mixed type and inline stickers.',content:typography},
];
export type DocsPage = (typeof pages)[number];
