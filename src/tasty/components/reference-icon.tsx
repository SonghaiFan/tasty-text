import {FaWikipediaW} from 'react-icons/fa6';
import {LuBookOpen,LuLink} from 'react-icons/lu';

/** Shared prefix sizing for definitions, source previews and ordinary links. */
export function ReferenceIcon({kind}:{kind:'term'|'wiki'|'link'}) {
 const Icon=kind==='wiki'?FaWikipediaW:kind==='term'?LuBookOpen:LuLink;
 return <Icon className="tasty-reference-icon" aria-hidden="true" focusable="false"/>;
}
