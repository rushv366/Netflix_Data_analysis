import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';  // Changed from './index.css'
import App from './App';  // Make sure this is App.js (not app.js)
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);