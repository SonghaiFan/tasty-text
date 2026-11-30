// Run with the Vite development server on port 5184 through ego-browser nodejs.
const assert = (await import('node:assert/strict')).default;
const task = await taskSpace('Rich inline layout verification');
const page = task.page('p1');
await page.goto('http://127.0.0.1:5184/playground/');
await page.waitForSelector('[data-layout-engine="pretext-rich-inline"]');
await page.evaluate(async () => {
  const resources = performance.getEntriesByType('resource').map(entry => entry.name);
  const React = (await import(resources.find(url => /\/react\.js\?/.test(url)))).default;
  const { createRoot } = (await import(resources.find(url => /\/react-dom_client\.js\?/.test(url)))).default;
  const { TastyText, Paragraph, Text, Term, Video, Line } = await import('/src/tasty/mdx.tsx');
  const h = React.createElement;
  const host = document.createElement('section');
  host.id = 'rich-fixture';
  Object.assign(host.style, { width: '516px', margin: '32px', font: '17px/34px Arial' });
  document.body.prepend(host);
  let mounts = 0;
  function Counter() {
    const [count, setCount] = React.useState(0);
    React.useEffect(() => { mounts++; return () => mounts--; }, []);
    return h('button', { id: 'rich-counter', onClick: () => setCount(value => value + 1) }, `Count ${count}`);
  }
  const root = createRoot(host);
  function render(mode = 'optimized', suffix = 'finish.') {
    root.render(h(TastyText, { layout: mode }, h(Paragraph, {},
      'Ship ', h('strong', {}, 'a long bold phrase that should wrap across multiple lines without becoming a chip'),
      ' with ', h('code', { style: { padding: '0 7px' } }, 'layoutNextLine() and more code'),
      ' 中文 é 👩🏽‍💻 عربي ', h(Counter), ' then ',
      h(Text, { mark: 'highlight' }, 'a highlighted phrase that wraps naturally across the same rich inline flow'),
      ' ', h('img', { src: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="88" height="56"><rect width="88" height="56" fill="tan"/></svg>', width: 88, height: 56, alt: 'Inline box' }),
      ' and ', h(Term, { definition: 'Retained definition' }, 'details'),
      ' ', h(Video, { src: '/examples/media/motion.mp4', caption: 'Retained player' }, 'watch'),
      ' ', h(Line, { values: [1, 3, 2, 5] }, 'trend'),
      ' ', h('a', { id: 'rich-link', href: '#rich-fixture' }, 'one ', h('em', {}, 'nested'), ' link'),
      ' ', suffix,
    )));
  }
  window.__richFixture = { host, root, render, mounts: () => mounts };
  render();
});
await page.waitForSelector('#rich-fixture [data-layout-engine="pretext-rich-inline"]');
await page.click('#rich-counter');
await page.evaluate(() => { window.__richFixture.counter = document.querySelector('#rich-counter'); });
for (const width of [760, 320, 260, 516]) {
  await page.evaluate(width => { window.__richFixture.host.style.width = `${width}px`; }, width);
  await page.waitForFunction(width => {
    const paragraph = document.querySelector('#rich-fixture p');
    return paragraph.clientWidth === width && paragraph.dataset.layoutEngine === 'pretext-rich-inline';
  }, width);
  // Observe after scheduled measurement and React's fragment commit.
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const state = await page.evaluate(() => {
    const paragraph = document.querySelector('#rich-fixture p');
    return {
      same: document.querySelector('#rich-counter') === window.__richFixture.counter,
      focused: document.activeElement === window.__richFixture.counter,
      count: document.querySelector('#rich-counter').textContent,
      mounts: window.__richFixture.mounts(),
      overflow: paragraph.scrollWidth - paragraph.clientWidth,
      links: document.querySelectorAll('#rich-link').length,
      styledBreaks: paragraph.querySelectorAll('strong br, .tasty-highlight br').length,
    };
  });
  assert.equal(state.same, true);
  assert.equal(state.focused, true);
  assert.equal(state.count, 'Count 1');
  assert.equal(state.mounts, 1);
  assert.equal(state.links, 1);
  assert.ok(state.overflow <= 1, `Unexpected overflow at ${width}px: ${state.overflow}`);
  if (width <= 320) assert.ok(state.styledBreaks > 0);
}
await page.click('#rich-fixture .tasty-term-button');
await page.waitForSelector('.tasty-term-popover');
await page.evaluate(() => { window.__richFixture.host.style.width = '320px'; });
assert.equal(await page.evaluate(() => document.querySelector('#rich-fixture .tasty-term-button').getAttribute('aria-expanded')), 'true');
await page.keyboard.press('Escape');
await page.click('#rich-fixture .tasty-video-trigger');
await page.waitForFunction(() => document.querySelector('dialog:modal')?.dataset.moving === 'false');
await page.evaluate(() => { window.__richFixture.video = document.querySelector('dialog:modal video'); window.__richFixture.host.style.width = '516px'; });
await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
assert.equal(await page.evaluate(() => document.querySelector('dialog:modal video') === window.__richFixture.video), true);
await page.keyboard.press('Escape');
await page.waitForFunction(() => !document.querySelector('dialog:modal'));
await page.focus('#rich-fixture .tasty-chart-trigger');
await page.keyboard.press('End');
await page.waitForSelector('[role="tooltip"]');
await page.keyboard.press('Escape');
await page.evaluate(() => window.__richFixture.render('balanced', 'updated content.'));
await page.waitForFunction(() => document.querySelector('#rich-fixture p')?.dataset.layout === 'balanced' && document.querySelector('#rich-fixture p').textContent.includes('updated content.'));
await page.waitForSelector('#rich-fixture [data-layout-engine="pretext-rich-inline"]');
assert.equal(await page.evaluate(() => document.querySelector('#rich-counter') === window.__richFixture.counter && window.__richFixture.mounts() === 1), true);
await page.evaluate(() => { window.__richFixture.host.style.width = '40px'; });
await page.waitForFunction(() => !document.querySelector('#rich-fixture p').dataset.layoutEngine);
assert.equal(await page.evaluate(() => document.querySelector('#rich-counter') === window.__richFixture.counter), true);
await page.evaluate(() => { window.__richFixture.host.style.width = '516px'; });
await page.waitForSelector('#rich-fixture [data-layout-engine="pretext-rich-inline"]');
console.log('PASS: Pretext fragments, mixed scripts, nested styles, tall boxes, state and focus across resize, retained overlays and media, chart keyboard interaction, and oversized fallback.');
await page.evaluate(() => { window.__richFixture.root.unmount(); window.__richFixture.host.remove(); delete window.__richFixture; });
await task.finish({ keep: [] });
