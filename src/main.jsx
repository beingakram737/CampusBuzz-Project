// File: client/src/main.jsx (Example)

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
// 1. AuthProvider ko import karein
import { AuthProvider } from './context/AuthContext.jsx'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. App ko AuthProvider se wrap karein */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
);