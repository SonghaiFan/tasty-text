import { describe, expect, it } from 'vitest';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { pages } from '../src/docs/content';
import { localizedPages } from '../src/docs/localization';
const parser = unified().use(remarkParse);
describe('bilingual documentation contracts', () => {
  for (const original of pages) {
    it(`${original.id} retains code examples and heading structure`, () => {
      const translated = localizedPages.find(page => page.id === original.id)!;
      expect(translated.content).toMatch(/[\u3400-\u9fff]/);
      expect(translated.label).not.toBe(original.label);
      const en = parser.parse(original.content).children;
      const zh = parser.parse(translated.content).children;
      expect(zh.filter(node => node.type === 'heading').map(node => node.depth))
        .toEqual(en.filter(node => node.type === 'heading').map(node => node.depth));
      expect(zh.filter(node => node.type === 'code').map(node => node.value))
        .toEqual(en.filter(node => node.type === 'code').map(node => node.value));
    });
  }
});
