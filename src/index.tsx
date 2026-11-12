import React from 'react';
import ReactDOM from 'react-dom/client';

// projects-imports
import App from './App';

// assets
import './index.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
