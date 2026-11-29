import './index.css'
import Snowfall from './components/Snowfall'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

const BG_IMAGE_URL =
  'https://t4.ftcdn.net/jpg/22/30/43/31/360_F_2230433178_Hel9MDZL9MnUa0K95bu090Xebmms4Hsy.jpg'

function App() {
  return (
    <div className="bg-canvas min-h-screen relative text-txt-primary overflow-x-hidden">
      {/* Fixed Snowy Landscape Photo Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${BG_IMAGE_URL}')` }}
        aria-hidden="true"
      />

      {/* Dark Atmospheric Readability Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(9, 13, 24, 0.72) 0%, rgba(9, 13, 24, 0.58) 45%, rgba(9, 13, 24, 0.80) 100%)',
        }}
        aria-hidden="true"
      />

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
