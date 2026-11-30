import {describe,it,expect} from 'vitest';
import {mdxHtml,text} from './helpers';
const source='The <Wikipedia url="https://en.wikipedia.org/wiki/Apollo_11" summary="First crewed lunar landing." title="Apollo 11">mission</Wikipedia> succeeded.';
describe('Wikipedia enrichment',()=>{
 it('keeps prose and shows a reference trigger',async()=>{const html=await mdxHtml(source);expect(text(html)).toContain('The mission succeeded.');expect(html).toMatch(/class="[^"]*\btasty-reference-icon\b/);});
 it.each(['javascript:alert(1)','https://en.wikipedia.org.evil.test/wiki/A','https://evil.test/wiki/A','http://en.wikipedia.org/wiki/A','https://user@en.wikipedia.org/wiki/A'])('rejects non-Wikipedia article %s',async url=>{await expect(mdxHtml(source.replace('https://en.wikipedia.org/wiki/Apollo_11',url))).rejects.toThrow('Wikipedia');});
 it('rejects executable media and missing summaries',async()=>{await expect(mdxHtml(source.replace(' title=', ' image="javascript:alert(1)" title='))).rejects.toThrow('image');await expect(mdxHtml(source.replace('summary="First crewed lunar landing."',''))).rejects.toThrow('summary');});
});
