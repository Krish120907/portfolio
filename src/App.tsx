import './index.css'
import MorphBackground from './components/MorphBackground'
import Snowfall from './components/Snowfall'
import SnowyLandscape from './components/SnowyLandscape'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-canvas min-h-screen relative text-txt-primary overflow-x-hidden">
      {/* Morphing Arctic Aurora Backdrop */}
      <MorphBackground />

      {/* Fixed Snowy Mountain Landscape Backdrop */}
      <div className="fixed bottom-0 left-0 right-0 pointer-events-none z-[2]">
        <SnowyLandscape />
      </div>

      {/* Page-wide Snowfall Effect */}
      <Snowfall />

      {/* Main Foreground Content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
