import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { lenis } from './lenis'

// A reload always starts at the top, even when the address ends in #work
history.scrollRestoration = 'manual'
if (performance.getEntriesByType('navigation')[0]?.type === 'reload' && location.hash) {
  history.replaceState(null, '', location.pathname + location.search)
}
window.scrollTo(0, 0)

function raf(time) { lenis.raf(time); requestAnimationFrame(raf) }
requestAnimationFrame(raf)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
