import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { profile } from '../data/profile'

const navItems = [
  { id: 'home', label: 'Home', district: '01' },
  { id: 'about', label: 'About', district: '02' },
  { id: 'projects', label: 'Projects', district: '03' },
  { id: 'skills', label: 'Skills', district: '04' },
  { id: 'experience', label: 'Experience', district: '05' },
  { id: 'contact', label: 'Contact', district: '06' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    )

    navItems.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080D18]/82 backdrop-blur-xl border-b border-[#E9EFF7]/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('home')
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2878FF]/40 bg-[#141E30]/80 transition-colors group-hover:border-[#55DDF5]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 20V11L8 9V20M10 20V6L14 4V20M16 20V9L20 12V20" stroke="#55DDF5" strokeWidth="1.75" strokeLinejoin="round" />
              <path d="M2 20H22" stroke="#2878FF" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-[0.22em] text-[#E9EFF7]">
              {profile.brand}
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#94A6BE]">
              PORTFOLIO // UGM
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-medium tracking-[0.06em] transition-colors ${
                  isActive ? 'text-[#E9EFF7]' : 'text-[#94A6BE] hover:text-[#E9EFF7]'
                }`}
              >
                <span className="font-mono text-[10px] text-[#55DDF5]/70 mr-1.5">{item.district}</span>
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute right-3.5 bottom-1 left-3.5 h-[2px] rounded-full bg-gradient-to-r from-[#2878FF] to-[#55DDF5]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={profile.cvPath}
            download="CV_Galih_Thaariq_Hidayat.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E9EFF7]/15 bg-[#141E30]/75 px-4 py-2 font-mono text-[11px] font-medium tracking-[0.1em] text-[#E9EFF7] transition-all hover:border-[#55DDF5]/60 hover:bg-[#2878FF]/20"
          >
            <Download className="h-3.5 w-3.5 text-[#55DDF5]" />
            CV.PDF
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E9EFF7]/12 bg-[#141E30]/80 text-[#E9EFF7] transition-colors hover:border-[#55DDF5]/50 lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="border-b border-[#E9EFF7]/10 bg-[#080D18]/96 px-6 py-5 backdrop-blur-xl lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2878FF]/15 text-[#E9EFF7] border border-[#2878FF]/35'
                        : 'text-[#94A6BE] hover:bg-[#141E30]/70 hover:text-[#E9EFF7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[#55DDF5]/80">DST-{item.district}</span>
                  </button>
                )
              })}
              <a
                href={profile.cvPath}
                download="CV_Galih_Thaariq_Hidayat.pdf"
                className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#2878FF] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3a86ff]"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
