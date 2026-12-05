/*
 * Copyright (c) 2026 NorteDevs (Jimmy D'Franco Velandia Orozco, Juan José Vera Arciniegas, William Camilo Igor Cely Urbina).
 * All rights reserved.
 * See the LICENSE file for the terms that apply to this source code.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)