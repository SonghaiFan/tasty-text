import { BookOpen, Link, BookMarked } from 'lucide-react';

/** Shared prefix sizing for definitions, source previews and ordinary links. */
export function ReferenceIcon({kind}:{kind:'term'|'wiki'|'link'}) {
 const Icon=kind==='wiki'?BookMarked:kind==='term'?BookOpen:Link;
 return <Icon className="tasty-reference-icon" aria-hidden="true" focusable="false"/>;
}
