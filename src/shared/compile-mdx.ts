import {tastyVariablePlugins} from '../tasty/mdx-variables';
import {evaluate} from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';

/** Standard MDX, evaluated locally from the author's editor input. */
export async function compileMdx(source:string){
 const result=await evaluate(source,{...runtime,...tastyVariablePlugins,baseUrl:import.meta.url});
 return result.default;
}
