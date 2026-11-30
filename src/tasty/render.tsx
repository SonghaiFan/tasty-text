import { Microvisualization } from './components/idioms.js';
import { type ReactNode } from 'react';
import { Wikipedia } from './wikipedia.js';
import { Media } from './media.js';
import type { ResolvedEnrichment } from './schema.js';
import { authorName } from './authoring.js';
import { Text, Symbol, Value, Meter, Sparkline, BarChart, PieChart, Badge, Term } from './components/index.js';

/** Internal: draw one validated inline component. Author components in mdx.tsx resolve their props first. */
export function Enrichment({ value, children, interactive, inspectLabel, uiLanguage }: { uiLanguage:'en'|'zh'; value: ResolvedEnrichment; children: ReactNode; interactive?:boolean; inspectLabel?:string }) {
  if (!value.valid) return <span className="tasty-invalid">{value.anchor || children}<span> [Invalid {authorName(value.component)}]</span></span>;
  switch (value.component) {
    case 'Wikipedia': return <Wikipedia enrichment={value} uiLanguage={uiLanguage}>{children}</Wikipedia>;
    case 'Text': return <Text enrichment={value}>{children}</Text>;
    case 'Symbol': return <Symbol enrichment={value}>{children}</Symbol>;
    case 'Value': return <Value enrichment={value} />;
    case 'Meter': return <Meter enrichment={value} />;
    case 'Sparkline': return <Sparkline enrichment={value} interactive={interactive} inspectLabel={inspectLabel}>{children}</Sparkline>;
    case 'Badge': return <Badge enrichment={value}>{children}</Badge>;
    case 'BarChart': return <BarChart enrichment={value} interactive={interactive} inspectLabel={inspectLabel}>{children}</BarChart>;
    case 'Discrete': case 'Tristate': case 'Bullet': case 'BoxPlot': return <Microvisualization enrichment={value} interactive={interactive}>{children}</Microvisualization>;
    case 'PieChart': return <PieChart enrichment={value} interactive={interactive}>{children}</PieChart>;
    case 'Image': case 'Video': case 'Audio': return <Media enrichment={value} uiLanguage={uiLanguage}>{children}</Media>;
    case 'Term': return <Term enrichment={value} uiLanguage={uiLanguage}>{children}</Term>;
  }
}

Enrichment.displayName = 'TastyEnrichment';
