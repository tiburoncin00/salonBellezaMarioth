import './styles/global.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Servicios from './components/Servicios'
import Galeria from './components/Galeria'
import Equipo from './components/Equipo'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    reveals.forEach(r => observer.observe(r))
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <Servicios />
      <Galeria />
      <Equipo />
      <Contacto />
      <Footer />
    </>
  )
}

export default App