import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '../paithiyakari_a_magical_birthday_experience';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
