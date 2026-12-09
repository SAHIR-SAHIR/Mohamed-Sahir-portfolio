import Navbar from './components/Navbar'
import VideoBackground from './components/VideoBackground'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingSocial from './components/FloatingSocial'

export default function App() {
  return (
    // No solid background here: the fixed video layer sits behind every section.
    <div className="pf-root min-h-screen text-[var(--pf-text)]">
      <VideoBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <FloatingSocial />
    </div>
  )
}