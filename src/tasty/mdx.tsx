'use client';
import {Slider} from './slider.js';
import {Variable,VariableProvider,VariableScope} from './variable.js';
export {Variable} from './variable.js';
export type {VariableProps} from './variable.js';
export {Slider} from './slider.js';
export type {SliderProps} from './slider.js';
import {StockPrice} from './stock-price.js';
export {StockPrice} from './stock-price.js';
export type {StockPriceProps} from './stock-price.js';
import {MixedType} from './mixed-type.js';
import {Sticker} from './sticker.js';
import {ArtText} from './art-text.js';
export {ArtText} from './art-text.js';
export type {ArtTextProps} from './art-text.js';
import {TypeComposition,TypeLine,TypeRun,TypeSlot} from './typography.js';
export {TypeComposition,TypeLine,TypeRun,TypeSlot} from './typography.js';
export type {TypeStyle,TypeCompositionProps,TypeLineProps,TypeRunProps,TypeSlotProps} from './typography.js';
import {tastyFontClass,type TastyFont} from './fonts.js';
import {Children,createContext,isValidElement,useContext,useMemo,type ReactNode,type HTMLAttributes} from 'react';
import type {ComponentName,Diagnostic,EnrichmentProps} from './schema.js';
const SERIES_ARRAY_PROPS=['values','labels','groups','domain'];
import {resolveEnrichment} from './resolve.js';
import {COMPONENT_PROPS} from './registry.js';
import {authorName} from './authoring.js';
import {Enrichment} from './render.js';
import {BalancedParagraph,type TextLayout} from './layout.js';
import {Link as BaseLink,type LinkProps} from './link.js';
export type {LinkProps} from './link.js';

export type Color='default'|'red'|'green'|'blue'|'amber'|'muted';
export interface InlineProps {children?:ReactNode; label?:string; className?:string; interactive?:boolean}
export interface TextProps extends InlineProps {color?:Color;face?:TastyFont;mark?:'highlight';size?:'small'|'normal'}
export interface IconProps extends InlineProps {name:string;kind?:'react-icons'|'lucide'|'glyph'|'emoji';color?:Color}
export interface StatusProps extends InlineProps {status:'success'|'warning'|'neutral'|'error'|'info'}
export interface ValueProps extends InlineProps {value:number;format?:'number'|'percent'|'currency';precision?:number;currency?:string}
export interface PortionProps extends InlineProps {value:number;total:number;unit?:string;color?:Color}
export interface ChartProps extends InlineProps {values?:string|readonly (number|null)[];labels?:string|readonly string[];domain?:string|readonly [number,number];unit?:string;source?:string;color?:Color}
export interface LineProps extends ChartProps {fill?:'none'|'soft';spots?:'none'|'last'|'extrema'}
export interface BarProps extends Omit<ChartProps,'values'> {values?:string|readonly (number|null|readonly (number|null)[])[];groups?:string|readonly string[];barWidth?:number;barSpacing?:number;negativeColor?:Color}
export interface TermProps extends InlineProps {definition:string}
export interface ImageProps extends InlineProps {src:string;alt:string;caption?:string}
export interface VideoProps extends InlineProps {src:string;poster?:string;caption?:string}
export interface AudioProps extends InlineProps {src:string;caption?:string;start?:number;end?:number}
export interface WikipediaProps extends InlineProps {url:string;summary:string;title?:string;image?:string;imageSource?:string;attribution?:'wikipedia'|'edited'|'author';fetchedAt?:string;revision?:string}
interface Settings {layout:TextLayout;locale:string;language:'en'|'zh'}
const SettingsContext=createContext<Settings>({layout:'balanced',locale:'en-AU',language:'en'});
export interface TastyTextProps extends HTMLAttributes<HTMLDivElement> {font?:TastyFont;layout?:TextLayout;locale?:string;language?:'en'|'zh'}
/** Optional scope for font, locale, interface language and paragraph layout. No MDX compilation. */
export function TastyText({children,font='body',layout='balanced',locale='en-AU',language='en',className,...attributes}:TastyTextProps){
 const settings=useMemo(()=>({layout,locale,language}),[layout,locale,language]);
 return <SettingsContext.Provider value={settings}><VariableProvider><div {...attributes} className={['tasty-document',tastyFontClass(font),className].filter(Boolean).join(' ')}>{children}</div></VariableProvider></SettingsContext.Provider>;
}
function textOf(node:ReactNode):string {
 return Children.toArray(node).map(child=>typeof child==='string'||typeof child==='number'?String(child):isValidElement<{children?:ReactNode}>(child)?textOf(child.props.children):'').join('');
}
function component<P extends InlineProps>(name:ComponentName){
 const tag=authorName(name);
 function Inline(input:P){
  const settings=useContext(SettingsContext),{children,label,className,interactive=true,...raw}=input;
  const props:EnrichmentProps={};
  for(const [key,value] of Object.entries(raw)){
   if(value===undefined)continue;
   if(!COMPONENT_PROPS[name].includes(key))throw new Error(`${tag}: unsupported prop "${key}".`);
   if(Array.isArray(value)&&SERIES_ARRAY_PROPS.includes(key)){
    const numeric=(v:unknown)=>typeof v==='number'&&Number.isFinite(v);
    const valid=value.every(v=>{
     if(key==='labels'||key==='groups')return typeof v==='string';
     if(key==='domain')return numeric(v);
     if(Array.isArray(v))return name==='BarChart'&&v.length>0&&v.every(n=>n===null||numeric(n));
     return v===null||numeric(v);
    });
    if(!valid||(key==='domain'&&value.length!==2))throw new Error(`${tag}: invalid ${key} array.`);
    // Arrays pass through unchanged: no comma-joined round trip, so labels may contain commas.
    props[key]=value;
   }else if(typeof value==='string'||typeof value==='number')props[key]=value;
   else throw new Error(`${tag}: invalid prop "${key}".`);
  }
  if(name==='Symbol'&&props.kind===undefined)props.kind='react-icons';
  const diagnostics:Diagnostic[]=[];
  const value=resolveEnrichment({component:name,props,anchor:label??textOf(children),valid:true},settings.locale,diagnostics);
  if(!value.valid)throw new Error(`${tag}: ${diagnostics.filter(d=>d.severity==='error').map(d=>d.message).join(' ')}`);
  const result=<Enrichment value={value} interactive={interactive} uiLanguage={settings.language}>{children}</Enrichment>;
  return className?<span className={className}>{result}</span>:result;
 }
 Inline.displayName=`Tasty${tag}`;
 return Inline;
}
export const Text=component<TextProps>('Text'),Icon=component<IconProps>('Symbol'),Status=component<StatusProps>('Badge');
export const Value=component<ValueProps>('Value'),Progress=component<Omit<PortionProps,'color'>>('Meter');
export const Line=component<LineProps>('Sparkline'),Bar=component<BarProps>('BarChart'),Pie=component<PortionProps>('PieChart'),Bullet=component<ChartProps>('Bullet'),Box=component<ChartProps>('BoxPlot');
export const Discrete=component<ChartProps>('Discrete'),Tristate=component<ChartProps & {negativeColor?:Color}>('Tristate');
export const Term=component<TermProps>('Term'),Image=component<ImageProps>('Image'),Video=component<VideoProps>('Video'),Audio=component<AudioProps>('Audio'),Wikipedia=component<WikipediaProps>('Wikipedia');
export function Paragraph({children,...props}:HTMLAttributes<HTMLParagraphElement>){
 const {layout}=useContext(SettingsContext);
 return <BalancedParagraph {...props} mode={layout}>{children}</BalancedParagraph>;
}
/** Link previews follow the TastyText interface language unless uiLanguage is set. */
export function Link(props:LinkProps){
 const {language}=useContext(SettingsContext);
 return <BaseLink uiLanguage={language} {...props}/>;
}
/** Pass directly to standard compiled MDX: <Content components={tastyComponents} />. */
export const tastyComponents={Slider,Variable,VariableScope,Paragraph,StockPrice,Discrete,Tristate,MixedType,Sticker,ArtText,TypeComposition,TypeLine,TypeRun,TypeSlot,Text,Icon,Status,Value,Progress,Line,Bar,Pie,Bullet,Box,Term,Image,Video,Audio,Wikipedia,Link,p:Paragraph,a:Link};
export type {TextLayout};

export {TASTY_FONTS,TASTY_FONT_GROUPS} from './fonts.js';
export type {TastyFont,TastyFontCategory} from './fonts.js';

export {LinkPreviewProvider,fetchLinkPreview} from './link-preview.js';
export type {LinkMetadata,LinkPreviewOptions} from './link-preview.js';

export {MixedType} from './mixed-type.js';
export type {MixedTypeProps} from './mixed-type.js';
export {Sticker} from './sticker.js';
export type {StickerProps} from './sticker.js';

export {fetchStockQuote,STOCK_RANGES} from './stock-quote.js';
export type {StockQuote,StockRange} from './stock-quote.js';
