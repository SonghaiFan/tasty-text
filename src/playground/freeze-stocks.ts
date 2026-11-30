import {unified} from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import {fetchStockQuote,STOCK_RANGES,type StockRange} from '../tasty/stock-quote';

/** Persist pending freeze components in the source, leaving prose and other MDX untouched. */
export async function freezeStocks(source:string){
 const tree=unified().use(remarkParse).use(remarkMdx).parse(source);
 const edits:{start:number;end:number;symbol:string;endpoint?:string;range:StockRange;original:string;existing:(string|null)[]}[]=[];
 function visit(node:typeof tree|typeof tree.children[number]){
  if((node.type==='mdxJsxTextElement'||node.type==='mdxJsxFlowElement')&&node.name==='StockPrice'){
   const attributes=node.attributes;
   const get=(name:string)=>attributes.find(a=>a.type==='mdxJsxAttribute'&&a.name===name);
   const mode=get('mode');
   if(mode?.type==='mdxJsxAttribute'&&mode.value==='live')return;
   if(get('prices'))return;
   const symbol=get('symbol');
   const endpoint=get('endpoint');
   const rangeAttribute=get('range');
   const range=rangeAttribute?.type==='mdxJsxAttribute'?rangeAttribute.value:'1mo';
   if(typeof range!=='string'||!STOCK_RANGES.includes(range as StockRange))throw new Error(`Freeze needs a literal range: ${STOCK_RANGES.join(', ')}.`);
   if(attributes.some(a=>a.type==='mdxJsxExpressionAttribute')||symbol?.type!=='mdxJsxAttribute'||typeof symbol.value!=='string'||(mode&&mode.type==='mdxJsxAttribute'&&mode.value!=='freeze')||(endpoint&&endpoint.type==='mdxJsxAttribute'&&typeof endpoint.value!=='string'))throw new Error('Freeze needs a literal symbol and mode="freeze" (or no mode).');
   const start=node.position!.start.offset!,end=node.position!.end.offset!;
   const original=source.slice(start,end);
   if(!original.endsWith('/>'))throw new Error('Use a self-closing <StockPrice … /> to freeze a quote.');
   // Fetch only after the entire document has been validated.
   edits.push({start,end,symbol:symbol.value,range:range as StockRange,endpoint:endpoint?.type==='mdxJsxAttribute'?endpoint.value as string:undefined,original,existing:attributes.filter(a=>a.type==='mdxJsxAttribute').map(a=>a.name)});
  }
  if('children' in node)for(const child of node.children)visit(child as typeof tree.children[number]);
 }
 visit(tree);
 const replacements=await Promise.all(edits.map(async edit=>{
  const {symbol,endpoint,range,original,existing}=edit;
  const quote=await fetchStockQuote(symbol,endpoint,undefined,range);
  const props=Object.entries(quote).filter(([key])=>!existing.includes(key)).map(([key,value])=>`${key}={${JSON.stringify(value)}}`).join(' ');
  return {...edit,text:original.slice(0,-2)+props+' />'};
 }));
 for(const edit of replacements.reverse())source=source.slice(0,edit.start)+edit.text+source.slice(edit.end);
 return {source,count:edits.length};
}
