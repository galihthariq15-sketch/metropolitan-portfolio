import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, Download, ChevronDown, MapPin } from 'lucide-react'
import { profile } from '../data/profile'

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Subtle mouse parallax for the night skyline backdrop
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 24 })
  const bgX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const bgY = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const gridX = useTransform(smoothX, [-0.5, 0.5], [-8, 8])
  const gridY = useTransform(smoothY, [-0.5, 0.5], [-6, 6])

  useEffect(() => {
    const handleMouse = (e) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5)
      mouseY.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('mousemove', handleMouse, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [mouseX, mouseY])

  // Typing animation for specialties
  useEffect(() => {
    const current = profile.typingRoles[roleIndex]
    const speed = isDeleting ? 28 : 56

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText.length < current.length) {
        setDisplayText(current.slice(0, displayText.length + 1))
      } else if (!isDeleting && displayText.length === current.length) {
        setTimeout(() => setIsDeleting(true), 1750)
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(current.slice(0, displayText.length - 1))
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % profile.typingRoles.length)
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080D18] pt-24 pb-20"
    >
      {/* Night metropolitan skyline background with parallax */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute -inset-6 z-0"
      >
        <img
          src="/images/skyline.webp"
          alt="Modern metropolitan city skyline at night"
          className="h-full w-full object-cover object-[70%_center] opacity-85"
        />
      </motion.div>

      {/* Architectural gradient scrim for clean editorial legibility */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#080D18] via-[#080D18]/86 to-[#080D18]/30" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#080D18] via-transparent to-[#080D18]/65" />

      {/* Subtle architectural coordinate grid */}
      <motion.div
        style={{ x: gridX, y: gridY }}
        className="pointer-events-none absolute inset-0 z-[2] city-grid-bg opacity-45"
      />

      {/* Right-edge vertical district telemetry (desktop) */}
      <div className="pointer-events-none absolute top-1/2 right-8 z-10 hidden -translate-y-1/2 flex-col items-end gap-5 xl:flex">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#94A6BE]/80 [writing-mode:vertical-rl]">
          DISTRICT 01 // CITY ENTRANCE
        </span>
        <div className="h-20 w-px bg-gradient-to-b from-[#55DDF5]/60 via-[#2878FF]/40 to-transparent" />
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#55DDF5]/80">
          01 / 06
        </span>
      </div>

      {/* Main content container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          {/* District marker line (editorial, not biscuit pill) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#55DDF5]"
          >
            <span className="h-px w-8 bg-[#55DDF5]/80" />
            <span>DISTRICT 01 · CITY ENTRANCE</span>
            <span className="hidden text-[#34445C] sm:inline">|</span>
            <span className="hidden items-center gap-1.5 text-[#94A6BE] sm:inline-flex">
              <MapPin className="h-3 w-3 text-[#2878FF]" />
              {profile.coordinates}
            </span>
          </motion.div>

          {/* Billboard Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.03em] text-[#E9EFF7] sm:text-6xl lg:text-[5.25rem]"
          >
            GALIH
            <br />
            THAARIQ
            <span className="block text-[#E9EFF7]/92">HIDAYAT</span>
          </motion.h1>

          {/* Role & typing line */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 space-y-2.5"
          >
            <p className="font-display text-lg font-medium tracking-[0.01em] text-[#E9EFF7] sm:text-xl">
              {profile.role}{' '}
              <span className="text-[#94A6BE]">· {profile.university}</span>
            </p>
            <div className="flex min-h-[1.75rem] items-center font-mono text-sm tracking-[0.04em] text-[#55DDF5] sm:text-[15px]">
              <span className="mr-2 text-[#2878FF]">&gt;_</span>
              <span>{displayText}</span>
              <span className="typing-caret ml-1 inline-block h-4 w-[2px] bg-[#55DDF5]" />
            </div>
            <p className="max-w-xl pt-1 text-base leading-relaxed text-[#94A6BE] sm:text-[17px]">
              {profile.heroSummary}
            </p>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#2878FF] px-6 py-3.5 font-display text-sm font-semibold tracking-[0.03em] text-white shadow-[0_0_0_1px_rgba(85,221,245,0.2),0_12px_32px_rgba(40,120,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3a86ff] hover:shadow-[0_0_0_1px_rgba(85,221,245,0.45),0_16px_40px_rgba(40,120,255,0.38)]"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <a
              href={profile.cvPath}
              download="CV_Galih_Thaariq_Hidayat.pdf"
              className="inline-flex items-center gap-2.5 rounded-lg border border-[#E9EFF7]/18 bg-[#141E30]/75 px-6 py-3.5 font-display text-sm font-medium tracking-[0.03em] text-[#E9EFF7] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#55DDF5]/60 hover:bg-[#141E30]"
            >
              <Download className="h-4 w-4 text-[#55DDF5]" />
              Download CV
            </a>
          </motion.div>

          {/* Subtle tagline bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-14 flex flex-wrap items-center gap-6 border-t border-[#E9EFF7]/10 pt-6 font-mono text-[11px] tracking-[0.14em] text-[#94A6BE]"
          >
            <span>{profile.tagline.toUpperCase()}</span>
            <span className="hidden h-3 w-px bg-[#34445C] sm:inline-block" />
            <span className="hidden sm:inline">{profile.location.toUpperCase()}</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#94A6BE] transition-colors hover:text-[#55DDF5]"
        aria-label="Scroll to About section"
      >
        <span>SCROLL</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-[#55DDF5]" />
        </motion.span>
      </motion.a>
    </section>
  )
}
