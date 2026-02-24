import React from 'react';
import ReactDOM from 'react-dom/client';
import { BoardProvider } from './context/BoardContext';
import App from './App.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BoardProvider>
      <App />
    </BoardProvider>
  </React.StrictMode>
);
