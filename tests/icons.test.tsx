import { beforeAll, describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Icon, Sticker, LucideIcon, preloadLucideIcons, iconStatus, registerIcons } from '../src/tasty';

beforeAll(() => preloadLucideIcons(['heart', 'telescope']));
describe('one Lucide authoring vocabulary', () => {
  it('renders the same name in inline icons and stickers', () => {
    const html = renderToStaticMarkup(<p><Icon name="heart">Love</Icon><Sticker name="heart" /></p>);
    expect(html.match(/lucide-heart/g)).toHaveLength(2);
    expect(html).toContain('Love');
  });
  it('renders only explicitly registered optional icons in both authoring components', () => {
    const Brand = () => <svg data-custom-icon="brand"><path d="M0 0h10v10H0z" /></svg>;
    registerIcons('brand', { Mark: Brand });
    const html = renderToStaticMarkup(<p><Icon name="brand/Mark">Brand</Icon><Sticker name="brand/Mark" /></p>);
    expect(html.match(/data-custom-icon="brand"/g)).toHaveLength(2);
    expect(() => registerIcons('brand', { Mark: () => <svg /> })).toThrow('Duplicate');
    expect(() => registerIcons('lucide', { Mark: Brand })).toThrow('Invalid');
  });
  it.each(['constructor', '__proto__', 'fa6/FaHeart', 'lucide/heart', 'not-an-icon', 'https://example.com/icon.svg'])('rejects invalid and removed identifiers: %s', async name => {
    expect(iconStatus(name)).toBe('unknown');
    expect(renderToStaticMarkup(<LucideIcon name={name} />)).toBe('');
    expect(() => renderToStaticMarkup(<Icon name={name}>Words</Icon>)).toThrow();
    await expect(preloadLucideIcons([name])).rejects.toThrow('Unknown Lucide icon');
  });
});
