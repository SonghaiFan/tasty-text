import type {TastyFont} from '../tasty/fonts';
import {FontPicker} from '../shared/FontPicker';
import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import Story from '../../examples/standard-mdx/Story.mdx';
import {TastyText,tastyComponents,type TextLayout} from '../tasty/mdx';
import '../tasty/styles.css';
import {Brand} from '../shared/Brand';
function Demo(){
 const [font,setFont]=useState<TastyFont>('body');
 const [layout,setLayout]=useState<TextLayout>('optimized');
 return <main style={{maxWidth:720,margin:'48px auto',padding:'0 24px',fontFamily:'system-ui',color:'#1d1d1f'}}><a href={import.meta.env.BASE_URL}><Brand/></a><p>This page is compiled by the official MDX compiler. Every enrichment stays inline.</p><label>Paragraph layout <select value={layout} onChange={e=>setLayout(e.target.value as TextLayout)}><option value="natural">Natural</option><option value="balanced">Balanced</option><option value="optimized">Optimized</option></select></label><FontPicker value={font} onChange={setFont}/><TastyText font={font} layout={layout}><Story components={tastyComponents}/></TastyText></main>;
}
createRoot(document.getElementById('root')!).render(<Demo/>);
