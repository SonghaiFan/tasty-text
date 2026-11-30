import type {ReactNode} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {compileMdx} from '../src/shared/compile-mdx';
import {TastyText,tastyComponents,type TastyTextProps} from '../src/tasty/mdx';

/** Compile an MDX string with the standard component map and render it on the server. */
export async function mdxHtml(source:string,props:Omit<TastyTextProps,'children'>={}){
 const Content=await compileMdx(source);
 return renderToStaticMarkup(<TastyText {...props}><Content components={tastyComponents}/></TastyText>);
}
/** Render JSX inside a TastyText scope. */
export const html=(node:ReactNode,props:Omit<TastyTextProps,'children'>={})=>renderToStaticMarkup(<TastyText {...props}>{node}</TastyText>);
/** Visible words only, without markup. */
export const text=(markup:string)=>markup.replace(/<[^>]+>/g,'');
