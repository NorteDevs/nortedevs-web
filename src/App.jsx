import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import LegalPage from './pages/LegalPage.jsx'

const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage.jsx'))

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/aviso-legal" element={<LegalPage />} />
          <Route
            path="/proyecto/:slug"
            element={
              <Suspense
                fallback={
                  <div className="container section">
                    <p>Cargando proyecto…</p>
                  </div>
                }
              >
                <ProjectDetailPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
