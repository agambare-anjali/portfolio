import { MotionConfig } from 'framer-motion'
import './App.css'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'
import { Work } from './components/Work'
import { useTheme } from './hooks/useTheme'
import { UI_KEYS } from './constants/constants'

function App() {
  const { theme, toggle } = useTheme()

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <a className="skip-link" href="#about">
        {UI_KEYS.SKIP_TO_CONTENT}
      </a>

      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}

export default App
