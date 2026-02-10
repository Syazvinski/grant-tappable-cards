import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import HowItWorks from './components/HowItWorks'
import Materials from './components/Materials'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-warm-50 text-warm-900 min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Products />
      <HowItWorks />
      <Materials />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
