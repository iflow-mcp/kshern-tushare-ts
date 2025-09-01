// 中文注释：应用入口文件
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './style.css';

const mount = document.getElementById('root');
if (!mount) {
  throw new Error('Root element #root not found');
}
const root = createRoot(mount);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
