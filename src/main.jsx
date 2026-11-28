import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/rubik-wet-paint/latin-400.css'
import '@fontsource/rubik-wet-paint/cyrillic-400.css'
import './styles.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
