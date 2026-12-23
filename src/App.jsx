import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import SkillMap from './components/SkillMap'
import Timeline from './components/Timeline'
import Footer from './components/Footer'

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080D18] text-[#E9EFF7]">
        {!introDone && <LoadingScreen onComplete={() => setIntroDone(true)} />}

        <Navbar />

        <main>
          <Hero />
          <About />
          <Projects />
          <SkillMap />
          <Timeline />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
