import { Route, Routes, useLocation } from 'react-router'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'
import Webmaster from './pages/Webmaster'
import Applications from './pages/Applications'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()
  return (
    <Layout>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/webmaster" element={<Webmaster />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
