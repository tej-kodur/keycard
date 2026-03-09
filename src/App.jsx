import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Innovation from './pages/Innovation'
import Insights from './pages/Insights'
import Collaborations from './pages/Collaborations'
import Contact from './pages/Contact'
import Careers from './pages/Careers'

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/about"          element={<About />} />
          <Route path="/services"       element={<Services />} />
          <Route path="/innovation"     element={<Innovation />} />
          <Route path="/insights"       element={<Insights />} />
          <Route path="/collaborations" element={<Collaborations />} />
          <Route path="/contact"        element={<Contact />} />
          <Route path="/careers"        element={<Careers />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
