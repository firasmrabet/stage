import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter as Router } from 'react-router-dom';
import { LoadingProvider } from './components/LoadingContext';
import { Provider } from 'react-redux';
import store from './store';
import { Toaster } from 'react-hot-toast';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <LoadingProvider>
      <Router>
      <Provider store={store}>
        <App />
        <Toaster />
        </Provider>
      </Router>
    </LoadingProvider>
  </React.StrictMode>
);
