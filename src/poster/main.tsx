import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import '../tasty/styles.css';
import {Poster} from './Poster';
createRoot(document.getElementById('root')!).render(<StrictMode><Poster/></StrictMode>);
