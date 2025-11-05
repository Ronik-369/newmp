// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import { AllergyProvider } from './context/AllergyContext.jsx'; // 1. Import Provider

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {/* 2. Wrap App with Context and Router */}
        <BrowserRouter>
            <AllergyProvider>
                <App />
            </AllergyProvider>
        </BrowserRouter>
    </React.StrictMode>,
);