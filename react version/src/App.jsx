import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Approaches from './components/Approaches'
import SustainingChange from './components/SustainingChange'
import DigitSection from './components/DigitSection'
import LatestProducts from './components/LatestProducts'
import Supporters from './components/Supporters'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100
    })
  }, [])

  return (
    <div className="font-['DM_Sans',sans-serif] text-[#2c3e50] antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Approaches />
      <SustainingChange />
      <DigitSection />
      <LatestProducts />
      <Supporters />
      <Footer />
    </div>
  )
}

export default App
