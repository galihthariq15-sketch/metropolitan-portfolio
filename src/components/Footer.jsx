import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Download,
  Copy,
  Check,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react'
import { profile } from '../data/profile'

function LinkedInIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  )
}

function GitHubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

const socialIconMap = {
  Email: Mail,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  Instagram: InstagramIcon,
}

export default function Footer() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#E9EFF7]/10 bg-[#080D18]"
    >
      {/* Night metropolitan avenue skyline backdrop unifying start and end */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/contact-skyline.webp"
          alt="Panoramic metropolitan city avenue at night"
          className="h-full w-full object-cover object-center opacity-68"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D18] via-[#080D18]/78 to-[#080D18]/88" />
        <div className="absolute inset-0 city-grid-bg opacity-25" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-12 lg:px-10 sm:pt-32">
        {/* Main CTA block */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#E9EFF7]/12 pb-16 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#55DDF5]">
              <span className="h-px w-7 bg-[#55DDF5]/75" />
              DISTRICT 06 · COMMUNICATION HUB
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#E9EFF7] sm:text-5xl lg:text-6xl">
              Let&apos;s build something{' '}
              <span className="text-[#55DDF5]">meaningful</span> together.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#94A6BE]">
              Terbuka untuk kolaborasi proyek teknologi jaringan, pengembangan web, desain visual, maupun kesempatan magang dan diskusi profesional.
            </p>

            {/* Primary actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#2878FF] px-6 py-3.5 font-display text-sm font-semibold text-white shadow-[0_12px_30px_rgba(40,120,255,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#3a86ff]"
              >
                <Mail className="h-4 w-4" />
                Send Email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E9EFF7]/18 bg-[#141E30]/80 px-5 py-3.5 font-mono text-xs tracking-[0.06em] text-[#E9EFF7] backdrop-blur-md transition-colors hover:border-[#55DDF5]/60"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#55DDF5]" />
                    COPIED
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#94A6BE]" />
                    {profile.email}
                  </>
                )}
              </button>
              <a
                href={profile.cvPath}
                download="CV_Galih_Thaariq_Hidayat.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E9EFF7]/15 bg-[#0D1526]/80 px-5 py-3.5 font-display text-sm font-medium text-[#E9EFF7] backdrop-blur-md transition-colors hover:border-[#2878FF]/60"
              >
                <Download className="h-4 w-4 text-[#55DDF5]" />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Communication channels grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5"
          >
            {profile.socials.map((social) => {
              const Icon = socialIconMap[social.label] || Mail
              const isExternal = social.href.startsWith('http')
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer noopener' : undefined}
                  className="group glass-panel flex flex-col justify-between rounded-xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2878FF]/55"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E9EFF7]/12 bg-[#141E30]/90 text-[#55DDF5]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#94A6BE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#55DDF5]" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold text-[#E9EFF7]">
                      {social.label}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-[#94A6BE]">
                      {social.handle}
                    </p>
                  </div>
                </a>
              )
            })}
          </motion.div>
        </div>

        {/* Bottom signature bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 font-mono text-[11px] tracking-[0.12em] text-[#94A6BE] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-semibold text-[#E9EFF7]">
              {profile.brand} © 2026
            </span>
            <span className="hidden text-[#34445C] sm:inline">|</span>
            <span>{profile.name}</span>
            <span className="hidden text-[#34445C] md:inline">|</span>
            <span className="hidden md:inline">{profile.coordinates}</span>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-[#94A6BE] transition-colors hover:text-[#55DDF5]"
          >
            BACK TO TOP
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
