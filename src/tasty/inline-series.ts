import type {SeriesRecord} from './schema.js';
const numeric=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
/** Literal MDX strings ("1,2,null") and React arrays ([1,2,null]) share one validator. */
export type SeriesInput=string|number|readonly (string|number|null|readonly (number|null)[])[];
function token(raw:unknown):number|null {
 if(raw===null)return null;
 if(typeof raw==='number'){if(!Number.isFinite(raw))throw new Error('Use comma-separated finite numbers or null.');return raw;}
 const text=String(raw).trim();
 if(text==='null')return null;
 if(!numeric.test(text)||!Number.isFinite(Number(text)))throw new Error('Use comma-separated finite numbers or null.');
 return Number(text);
}
function numbers(input:unknown):(number|null)[] {
 return Array.isArray(input)?input.map(token):String(input).split(',').map(token);
}
/** Arrays keep their items verbatim, so labels such as "Paris, France" survive. */
function strings(input:unknown):string[] {
 return Array.isArray(input)?input.map(v=>String(v).trim()):String(input).split(',').map(v=>v.trim());
}
/** Lightweight author input, normalized to the same validated series as sidecar data. */
export function inlineSeries(props:Record<string,unknown>,anchor:string,type:string,maxLength:number):SeriesRecord {
 const input=props.values;
 if(typeof input!=='string'&&!Array.isArray(input))throw new Error(`${type} requires values="1,2,3" or a data reference.`);
 const stacked=type==='BarChart'&&(Array.isArray(input)?input.some(Array.isArray):input.includes(':'));
 const stacks=stacked?(Array.isArray(input)?input:input.split(',').map(group=>group.split(':'))).map(group=>numbers(Array.isArray(group)?group:[group])):undefined;
 if(stacks&&stacks.reduce((n,group)=>n+group.length,0)>maxLength)throw new Error('Stacked series exceeds the segment limit.');
 const groups=props.groups===undefined?undefined:strings(props.groups);
 if(groups&&(!stacks||groups.some(v=>!v)||groups.length!==Math.max(...stacks.map(v=>v.length))))throw new Error('Provide one nonempty group name per stacked segment, for example groups="Female,Male".');
 const values=stacks?stacks.map(group=>group.every(v=>v===null)?null:group.reduce<number>((sum,v)=>sum+(v??0),0)):numbers(input);
 if(values.some(v=>v!==null&&!Number.isFinite(v)))throw new Error('Stack totals must be finite.');
 if(values.length>maxLength)throw new Error('Inline series exceeds the observation limit.');
 const observed=stacks?stacks.flatMap(group=>[group.reduce<number>((sum,v)=>sum+Math.max(0,v??0),0),group.reduce<number>((sum,v)=>sum+Math.min(0,v??0),0)]):values.filter((v):v is number=>v!==null);
 if(observed.some(v=>!Number.isFinite(v)))throw new Error('Positive and negative stack totals must be finite.');
 let min=observed.length?Math.min(...observed):0,max=observed.length?Math.max(...observed):1;
 if(['BarChart','Bullet','Tristate'].includes(type)){min=Math.min(0,min);max=Math.max(0,max);}
 if(min===max){if(min===0)max=1;else if(min>0)min=0;else max=0;}
 if(props.domain!==undefined){const d=numbers(props.domain);if(d.length!==2||d.some(v=>v===null)||d[0]!>=d[1]!)throw new Error('Domain must be two increasing finite numbers.');[min,max]=d as [number,number];if(observed.some(v=>v<min||v>max))throw new Error('Domain must contain every observation.');}
 const labels=props.labels===undefined?values.map((_,i)=>type==='Bullet'?i===0?'Target':i===1?'Actual':`Range ${i-1}`:String(i+1)):strings(props.labels);
 if(labels.length!==values.length||labels.some(v=>!v))throw new Error('Provide one nonempty label per value.');
 if(props.unit!==undefined&&!String(props.unit).trim())throw new Error('Unit must be nonempty when supplied.');
 if(props.source!==undefined&&!String(props.source).trim())throw new Error('Source must be nonempty when supplied.');
 return {kind:'series',label:anchor,unit:props.unit===undefined?'':String(props.unit),order:'ordinal',values,...(stacks?{stacks}:{}),...(groups?{groups}:{}),labels,domain:[min,max],source:''};
}
