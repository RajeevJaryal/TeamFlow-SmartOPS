// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import store from './store/store'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1A1D2E',
              color: '#E8E9EE',
              border: '1px solid #282C40',
              borderRadius: '12px',
              fontFamily: 'DM Sans, sans-serif',
            },
            success: { iconTheme: { primary: '#2ECC71', secondary: '#1A1D2E' } },
            error: { iconTheme: { primary: '#F43F5E', secondary: '#1A1D2E' } },
          }}
        />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
)