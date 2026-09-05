import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './App.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext'
import { StoreProvider } from './context/StoreContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <StoreProvider>
          <App />
        </StoreProvider>
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
