import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Tipografías autoalojadas: se sirven desde el propio sitio, sin depender de Google Fonts.
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';

import './styles/tokens.css';
import './styles/base.css';
import './styles/accents.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
