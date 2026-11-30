import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRequire } from 'node:module';
import { IconsManifest } from 'react-icons';
import { ReactIcon, REACT_ICON_NAMES, REACT_ICON_SETS, preloadReactIcons, Icon } from '../src/tasty/index';
import { html, text } from './helpers';
const require = createRequire(import.meta.url);
describe('React Icons authoring', () => {
  it('matches the installed collections and every exported icon without name collisions', () => {
    expect(REACT_ICON_SETS.map(set => set.id)).toEqual(IconsManifest.map(set => set.id));
    for (const set of REACT_ICON_SETS) {
      const module = require(`react-icons/${set.id}`);
      expect(set.names).toEqual(Object.keys(module).filter(name => typeof module[name] === 'function').sort());
      expect(set.licenseUrl).toMatch(/^https?:/);
    }
    expect(new Set(REACT_ICON_NAMES).size).toBe(REACT_ICON_NAMES.length);
    expect(REACT_ICON_NAMES).toContain('fa/FaHeart'); expect(REACT_ICON_NAMES).toContain('fa6/FaHeart');
  });
  it.each(REACT_ICON_SETS)('renders $name after preload, preserving the words', async set => {
    const name = `${set.id}/${set.names[0]}`;
    await preloadReactIcons([name]);
    const markup = html(<p>A <Icon name={name} color="blue">meaningful phrase</Icon>.</p>);
    expect(text(markup)).toBe('A meaningful phrase.');
    expect(markup).toContain('<svg'); expect(markup).toContain(`data-tasty-icon="${name}"`); expect(markup).toContain('aria-hidden="true"');
  });
  it.each(['constructor', '__proto__', 'fa6/constructor', 'fa6/NotAnIcon', 'FaHeart', 'https://example.com/a.svg'])('rejects unregistered names: %s', async name => {
    await preloadReactIcons(['fa6/FaHeart']);
    expect(() => html(<p>A <Icon name={name}>text</Icon>.</p>)).toThrow('Icon requires a registered kind and name');
    await expect(preloadReactIcons([name])).rejects.toThrow('Unknown React icon');
    expect(renderToStaticMarkup(<ReactIcon name={name} />)).toBe('');
  });
});

describe('lazy icon-name validation', () => {
  it('accepts well-formed names before their collection loads, then validates exactly', async () => {
    const { reactIconStatus } = await import('../src/tasty/react-icons');
    expect(reactIconStatus('fa6/FaHeart')).not.toBe('unknown');
    for (const name of ['FaHeart', 'nope/FaHeart', 'fa6/faHeart', 'fa6/', '/FaHeart', 'lucide/Arrow', 'lucide/constructor-']) expect(reactIconStatus(name)).toBe('unknown');
    await preloadReactIcons(['fa6/FaHeart']);
    expect(reactIconStatus('fa6/FaHeart')).toBe('known');
    expect(reactIconStatus('fa6/FaNotARealIcon')).toBe('unknown');
  });
});
