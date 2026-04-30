import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#f5f2ee',
            border: '1px solid #e63022'
          },
          success: {
            iconTheme: {
              primary: '#e63022',
              secondary: '#1a1a1a'
            }
          }
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
