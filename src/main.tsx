import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { trackContactClick } from './lib/analytics'
import './index.css'

document.addEventListener('click', trackContactClick)
document.addEventListener('auxclick', trackContactClick)

const root = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
