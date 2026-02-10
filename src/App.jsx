import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Cards from './components/Cards'
import HowItWorks from './components/HowItWorks'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-warm-900 text-warm-50 min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Cards />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
