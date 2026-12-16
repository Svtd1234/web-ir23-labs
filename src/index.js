import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import store from './redux/store';
import { StadiumsProvider } from './context/StadiumsContext';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <StadiumsProvider>
          <App />
        </StadiumsProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
