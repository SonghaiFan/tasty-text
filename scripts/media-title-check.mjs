import assert from 'node:assert/strict';
const task=await taskSpace('Tasty Text retained title regression'),page=task.page('p1');
await page.goto('http://127.0.0.1:5184/');
console.log(await page.snapshot());
for(const kind of ['image','video']){
 const selector=`.hero-demo .tasty-${kind}-trigger`;
 await page.evaluate(selector=>{
  const a=document.querySelector(selector),label=a.querySelector('.tasty-media-retained-title');
  window.titleCheck={label,text:label.firstChild,shadow:getComputedStyle(label).textShadow,height:a.getBoundingClientRect().height};
 },selector);
 await page.click(selector);
 await page.waitForFunction(()=>document.querySelector('dialog:modal')?.dataset.moving==='false');
 assert.equal(await page.evaluate(()=>{const c=window.titleCheck;return document.querySelector('dialog:modal .tasty-media-retained-title')===c.label&&c.label.firstChild===c.text&&getComputedStyle(c.label).textShadow===c.shadow;}),true);
 await page.keyboard.press('Escape');
 await page.waitForFunction(()=>!document.querySelector('dialog[open]'));
 assert.equal(await page.evaluate(selector=>{const c=window.titleCheck,a=document.querySelector(selector);return a.querySelector('.tasty-media-retained-title')===c.label&&c.label.firstChild===c.text&&getComputedStyle(c.label).textShadow===c.shadow&&a.getBoundingClientRect().height===c.height;},selector),true);
}
console.log('PASS: retained element and text nodes, stable shadow, unchanged source height.');
await task.finish({keep:[]});
