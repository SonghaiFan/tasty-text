import {MdxPreview} from '../shared/MdxPreview';
import {typographyExample} from '../shared/typography-example';
import './poster.css';
export function Poster(){
 return <main className="poster-page"><header className="poster-nav"><a href={import.meta.env.BASE_URL}>Tasty Text / Type study 01</a></header>
 <div className="poster-art"><MdxPreview source={typographyExample}/></div>
 <footer className="poster-footer"><p>We are such stuff as dreams are made on.</p><p>Text + effect + sticker.</p><a href={`${import.meta.env.VITE_PLAYGROUND_URL || import.meta.env.BASE_URL+'playground/'}#typography`}>Edit in playground ↗</a></footer>
 <details className="poster-source"><summary>Recreate with Tasty Text</summary><pre><code>{typographyExample}</code></pre></details></main>;
}
