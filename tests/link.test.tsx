import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {Link} from '../src/tasty/mdx';
import {mdxHtml} from './helpers';

describe('link previews',()=>{
 it('retains a usable href with preview semantics for Markdown links and Link',async()=>{
  for(const html of [await mdxHtml('Read [NASA](https://www.nasa.gov/ "Mission context").'),renderToStaticMarkup(<Link href="https://www.nasa.gov/" summary="Mission context">NASA</Link>)]){
   expect(html).toContain('href="https://www.nasa.gov/"');
   expect(html).toContain('aria-expanded="false"');
   expect(html).not.toContain('role="region"');
  }
 });
 it('keeps local navigation, downloads and opt-outs native',()=>{
  for(const props of [{href:'#story'},{href:'/docs/'},{href:'mailto:a@example.com'},{href:'https://example.com/file',download:true},{href:'https://example.com',preview:false},{href:'https://'}]){
   expect(renderToStaticMarkup(<Link {...props}>Source</Link>)).not.toContain('aria-expanded');
  }
  expect(()=>renderToStaticMarkup(<Link href="javascript:alert(1)">Bad</Link>)).toThrow('unsupported URL');
 });
});
