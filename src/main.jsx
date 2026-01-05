import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Error Overlay for debugging
window.addEventListener('error', (event) => {
  const errorBox = document.createElement('div');
  errorBox.style.position = 'fixed';
  errorBox.style.top = '0';
  errorBox.style.left = '0';
  errorBox.style.width = '100%';
  errorBox.style.padding = '20px';
  errorBox.style.backgroundColor = 'red';
  errorBox.style.color = 'white';
  errorBox.style.zIndex = '9999';
  errorBox.innerText = `Error: ${event.message}\n${event.error ? event.error.stack : ''}`;
  document.body.appendChild(errorBox);
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
