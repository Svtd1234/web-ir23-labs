import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { StadiumsProvider } from './context/StadiumsContext';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <StadiumsProvider>
        <App />
      </StadiumsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
