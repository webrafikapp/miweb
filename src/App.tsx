import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const Webmaster = lazy(() => import('./pages/Webmaster'))
const Applications = lazy(() => import('./pages/Applications'))
const Contact = lazy(() => import('./pages/Contact'))

export default function App() {
  const location = useLocation()
  return (
    <Layout>
      <Suspense fallback={<div className="min-h-screen" />}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/webmaster" element={<Webmaster />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </Layout>
  )
}
