import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import './index.css'
import App from './App.jsx'
import { Themeprovider } from './context/themecontext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Themeprovider>
      <App />
    </Themeprovider>
  </StrictMode>,
)
