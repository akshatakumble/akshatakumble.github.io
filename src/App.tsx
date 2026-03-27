import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Research from './components/Research'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative">
      {/* Subtle radial glow behind hero */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,106,247,0.12) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Footer />
      </div>
    </div>
  )
}
