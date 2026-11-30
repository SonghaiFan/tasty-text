import type {ComponentName} from './schema.js';
/** Author tags whose internal renderer has another name. */
export const directTags={Icon:'Symbol',Status:'Badge',Line:'Sparkline',Bar:'BarChart',Pie:'PieChart',Progress:'Meter',Box:'BoxPlot'} as const;
export type AuthorComponentName=Exclude<ComponentName,'Symbol'|'Badge'|'Sparkline'|'BarChart'|'PieChart'|'Meter'|'BoxPlot'>|keyof typeof directTags;
/** The tag authors write for an internal component, e.g. Sparkline → Line, Badge → Status. */
export function authorName(name:ComponentName):AuthorComponentName {
 return (Object.entries(directTags).find(([,component])=>component===name)?.[0]??name) as AuthorComponentName;
}
