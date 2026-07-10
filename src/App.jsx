import { useState } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import GlowCursor from './components/GlowCursor'
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certificates from "./components/Certificates";

function App() {
  const [theme, setTheme] = useState('dark')
  const [loading, setLoading] = useState(true)

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  return (
    <div>
      <GlowCursor />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certificates />
      <Contact />
    </div>
  )
}

export default App