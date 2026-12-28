import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { FavoritesProvider } from './context/FavoritesContext';
import { ShoppingCartProvider } from './context/ShoppingCartContext';
import { GamificationProvider } from './context/GamificationContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FavoritesProvider>
      <GamificationProvider>
      <ShoppingCartProvider>
        <App />
      </ShoppingCartProvider>
      </GamificationProvider>
    </FavoritesProvider>
  </React.StrictMode>
);
