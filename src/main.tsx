import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NightSky from './components/night-sky/NightSky.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NightSky />
  </StrictMode>,
)
