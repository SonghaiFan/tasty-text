import {StrictMode,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Link,LinkPreviewProvider,type TextLayout} from '../tasty';
import {MdxPreview} from '../shared/MdxPreview';
import {Brand} from '../shared/Brand';
import {FontPicker} from '../shared/FontPicker';
import {tastyFontClass,type TastyFont} from '../tasty/fonts';
import {storySource,photo,evidence} from './story';
import {PlainMdx,blockText} from './plain';
import '../tasty/styles.css';
import './showcase.css';

function Showcase(){
 const [layout,setLayout]=useState<TextLayout>('balanced');
 const [font,setFont]=useState<TastyFont>('spectral');
 const [plain,setPlain]=useState(false);
 const plainRef=useRef<HTMLDivElement>(null);
 function download(){const url=URL.createObjectURL(new Blob(['One small step. Six journeys.\n\n'+(plainRef.current?blockText(plainRef.current):'')+'\n'],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='apollo-tasty-text.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <div className="showcase">
  <a className="skip-link" href="#story">Skip to story</a>
  <header className="showcase-nav"><a href={import.meta.env.BASE_URL} aria-label="Tasty Text home"><Brand/></a><nav aria-label="Showcase"><a href="#story">Read the story</a><a href="#behind">Behind the text</a></nav></header>
  <main>
   <section className="story-cover" aria-labelledby="title"><div className="cover-copy"><p className="eyebrow">An interactive history</p><h1 id="title">One small step.<br/>Six journeys.</h1><p className="cover-intro">Hear the moment. See the evidence. Follow what six journeys brought back from the Moon.</p><a className="read-link" href="#story">Read the story <span aria-hidden="true">↗</span></a></div><figure><img src={photo} alt="Buzz Aldrin on the lunar surface, photographed by Neil Armstrong" width="640" height="640" fetchPriority="high"/><figcaption>Buzz Aldrin, July 1969. Photograph by Neil Armstrong / NASA.</figcaption></figure></section>
   <div className="reading-desk" id="story">
    <aside className="story-margin"><p className="margin-label">Inside this story</p><p>Click underlined media to open the archive. Hover or focus a chart to inspect its numbers.</p><p>Based on NASA records.<br/>About 5 minutes.</p><a href="#sources">Sources & measurements ↗</a></aside>
    <div className="story-column">
     <div className="reading-controls"><div role="group" aria-label="Reading view"><button aria-pressed={!plain} onClick={()=>setPlain(false)}>Enriched</button><button aria-pressed={plain} onClick={()=>setPlain(true)}>Plain text</button></div><label>Layout <select value={layout} disabled={plain} onChange={e=>setLayout(e.target.value as TextLayout)}><option value="natural">Natural</option><option value="balanced">Balanced</option><option value="optimized">Optimized</option></select></label><FontPicker value={font} onChange={setFont}/></div>
     <article hidden={!plain} className={`story-plain tasty-document ${tastyFontClass(font)}`} aria-label="Plain text story"><p className="view-note">The same words, without inline visuals.</p><div ref={plainRef}><PlainMdx source={storySource}/></div></article>{!plain&&<div className={`story-prose ${tastyFontClass(font)}`}><MdxPreview source={storySource} layout={layout} font={font}/></div>}
     <footer className="story-end"><span>End of story</span><button onClick={download}>Download complete text ↗</button></footer>
    </div>
   </div>
   <section className="story-sources" id="sources"><p>The record behind the story</p><h2>Every number has a place to go.</h2><p>Six landing missions, in order: 11, 12, 14, 15, 16, 17. Points use equal mission spacing. All calculations use the published, rounded values below.</p><div className="source-table"><table><caption>NASA NSSDCA: Apollo Lunar Landings</caption><thead><tr><th scope="col">Mission</th><th scope="col">Samples (kg)</th><th scope="col">EVA (hours)</th><th scope="col">Traverse (km)</th></tr></thead><tbody>{evidence.data.samples.labels.map((label,i)=><tr key={label}><th scope="row">{label}</th><td>{evidence.data.samples.values[i].toFixed(2)}</td><td>{evidence.data.eva.values[i].toFixed(2)}</td><td>{evidence.data.traverse.values[i]}</td></tr>)}</tbody></table></div><ul><li><Link href="https://nssdc.gsfc.nasa.gov/planetary/lunar/apolloland.html">NASA: Apollo landing data ↗</Link></li><li><Link href="https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/">NASA: Apollo 11 mission overview ↗</Link></li><li><Link href="https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11ov.html">NASA: lunar surface stay ↗</Link></li><li><Link href="https://www.nasa.gov/historical-sounds/">NASA: historical audio ↗</Link></li><li><Link href="https://www.nasa.gov/specials/apollo50th/videos-download.html">NASA: original and restored television ↗</Link></li><li><Link href="https://images.nasa.gov/details/as11-40-5903">NASA: photograph AS11-40-5903 ↗</Link></li></ul><p className="source-note">The video is a 20-second excerpt, resized and compressed; the audio recording and photograph are local copies of NASA assets. The Wikipedia preview is an author-written summary. This independent demonstration does not imply NASA endorsement.</p></section>
   <section className="behind-text" id="behind"><p>Made with Tasty Text</p><h2>One story. The whole vocabulary.</h2><p>Typography and values; icons and status; line, bar, pie, progress, bullet, box, discrete and sign charts; definitions, links and Wikipedia; image, audio and video. All are real Tasty Text components in the story above.</p><p>The body uses Spectral, the cover uses Bebas Neue, the mission clock uses Geist Mono, and the closing reflection uses Grand Hotel. Try another family in the reading controls.</p><details><summary>Read the MDX source</summary><pre><code>{storySource}</code></pre></details><details><summary>Inspect the evidence data</summary><pre><code>{JSON.stringify(evidence,null,2)}</code></pre></details><a href={`${import.meta.env.BASE_URL}docs/`}>Build your own story ↗</a></section>
  </main><footer className="page-footer"><a href={import.meta.env.BASE_URL}><Brand/></a><span>Words first. More within them.</span></footer>
 </div>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><LinkPreviewProvider endpoint={import.meta.env.VITE_LINK_PREVIEW_ENDPOINT||(import.meta.env.PROD&&import.meta.env.BASE_URL!=='/'?null:'/api/link-preview')} snapshotUrl={`${import.meta.env.BASE_URL}link-previews.json`}><Showcase/></LinkPreviewProvider></StrictMode>);
