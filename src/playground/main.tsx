import "../styles/report-base.css";
import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.js';
import '../tasty/styles.css';
import './app.css';

import '../styles/apple-theme.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
