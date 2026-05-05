import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import TestApp from './TestApp.jsx';

// Прокрутка вверх при загрузке страницы
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

// Временно используем TestApp для проверки
const USE_TEST = false;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {USE_TEST ? (
      <TestApp />
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </StrictMode>
);
