import {useState} from 'react';
import {TASTY_FONTS, TASTY_FONT_GROUPS, tastyFontClass} from '../tasty/fonts';

const families = TASTY_FONTS.filter(font => font.category !== 'system');
const defaultText = 'A little more taste.';

export function FontShowcase() {
 const [text, setText] = useState(defaultText);
 const [size, setSize] = useState(36);
 return <section id="fonts" className="font-showcase" aria-labelledby="font-showcase-title">
  <header className="font-showcase-heading">
   <div><h2 id="font-showcase-title">A voice for every word.</h2><p>{families.length} built-in fonts. Try your own words and compare them side by side.</p></div>
   <span className="font-showcase-label">Built-in type</span>
  </header>
  <div className="font-showcase-controls">
   <label className="font-preview-text">Preview text<input value={text} placeholder={defaultText} maxLength={160} onChange={event => setText(event.target.value)} /></label>
   <label className="font-preview-size">Size <output>{size} px</output><input type="range" min={24} max={60} value={size} onChange={event => setSize(Number(event.target.value))} /></label>
  </div>
  <div className="font-specimens">
   {families.map(font => <article className="font-specimen" key={font.id} data-font={font.id}>
    <header><h3>{font.label}</h3><span>{TASTY_FONT_GROUPS.find(group => group.id === font.category)?.label}</span></header>
    <p className={`font-specimen-text ${tastyFontClass(font.id)}`} style={{fontSize:size}}>{text || defaultText}</p>
    <footer><code>face="{font.id}"</code><a href={font.source} target="_blank" rel="noreferrer">Source · {font.license} ↗</a></footer>
   </article>)}
  </div>
  <p className="font-showcase-note">Use <code>{'<Text face="spectral">Your words</Text>'}</code> in MDX, or set <code>font</code> on <code>TastyText</code> for a whole document. Chinese and other unsupported characters use your system’s fallback fonts.</p>
 </section>;
}
