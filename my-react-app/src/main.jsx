import React from 'react'
// Nota: Importiamo 'createRoot' da 'react-dom/client' invece di tutto 'ReactDOM'
import { createRoot } from 'react-dom/client' 
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'

// Inizializziamo l'app usando createRoot
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)