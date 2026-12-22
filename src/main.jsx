import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import InstallApp from './components/InstallApp';
import './styles/global.css';
import './styles/components.css';
import './styles/workspace.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <InstallApp />
  </React.StrictMode>
);
