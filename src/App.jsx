import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Eventi from './pages/Eventi.jsx'
import Info from './pages/Info.jsx'
import Storia from './pages/Storia.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ background: '#0A0608', minHeight: '100vh', color: '#F0EDE6', fontFamily: 'Arial, sans-serif' }}>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/eventi" element={<Eventi />} />
          <Route path="/info" element={<Info />} />
          <Route path="/storia" element={<Storia />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
