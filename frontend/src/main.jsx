/**
 * main.jsx — Application Entry Point
 *
 * Renders the App component into the DOM.
 * Imports global styles (including Tailwind CSS).
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
