import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ChevronDown, MapPin, Calendar } from 'lucide-react'
import { experiences } from '../data/experience'

export default function Timeline() {
  const containerRef = useRef(null)
  const [expandedId, setExpandedId] = useState(experiences[0].id)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 62%'],
  })

  const trackScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-[#E9EFF7]/8 bg-[#090F1D] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 city-grid-bg opacity-22" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[380px] w-[520px] rounded-full bg-[#2878FF]/7 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-[#E9EFF7]/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#55DDF5]">
              <span className="h-px w-7 bg-[#55DDF5]/70" />
              DISTRICT 05 · CITY TIMELINE
            </p>
            <h2 className="font-display text-4xl font-bold tracking-[-0.025em] text-[#E9EFF7] sm:text-5xl">
              Journey &amp; Experience
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#94A6BE]">
            Setiap stasiun mewakili perjalanan organisasi, kepanitiaan, dan pendidikan. Klik untuk membuka rincian peran.
          </p>
        </motion.div>

        {/* Vertical rail timeline */}
        <div ref={containerRef} className="relative pl-10 sm:pl-14">
          {/* Base rail line */}
          <div className="absolute top-3 bottom-3 left-[15px] w-[2px] rounded-full bg-[#1C283F] sm:left-[21px]" />

          {/* Scroll-filled rail line */}
          <motion.div
            style={{ scaleY: trackScaleY, transformOrigin: 'top' }}
            className="absolute top-3 bottom-3 left-[15px] w-[2px] rounded-full bg-gradient-to-b from-[#55DDF5] via-[#2878FF] to-[#9B87F5] sm:left-[21px]"
          />

          <div className="space-y-6">
            {experiences.map((item, idx) => {
              const isOpen = expandedId === item.id
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Station node */}
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    aria-label={`Toggle station ${item.title}`}
                    className="absolute top-7 -left-[33px] flex h-5 w-5 items-center justify-center rounded-full border-2 bg-[#080D18] transition-transform hover:scale-110 sm:-left-[41px] sm:h-6 sm:w-6"
                    style={{
                      borderColor: isOpen ? '#E9EFF7' : item.accent,
                      boxShadow: isOpen ? `0 0 18px ${item.accent}88` : 'none',
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.accent }}
                    />
                  </button>

                  {/* Station card */}
                  <div
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#2878FF]/45 bg-[#0E1729]/95 shadow-[0_16px_42px_rgba(0,0,0,0.4)]'
                        : 'border-[#E9EFF7]/10 bg-[#0D1526]/75 hover:border-[#E9EFF7]/22'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] tracking-[0.15em]">
                          <span style={{ color: item.accent }}>{item.stationCode}</span>
                          <span className="text-[#34445C]">//</span>
                          <span className="text-[#94A6BE]">{item.lineTag}</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-[#E9EFF7] sm:text-2xl">
                          {item.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-sm text-[#94A6BE]">
                          <span className="font-medium text-[#E9EFF7]/90">{item.role}</span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                            <Calendar className="h-3.5 w-3.5 text-[#55DDF5]" />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs">
                            <MapPin className="h-3.5 w-3.5 text-[#2878FF]" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E9EFF7]/12 bg-[#141E30]/75 text-[#E9EFF7]"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="station-body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#E9EFF7]/8 px-6 pt-5 pb-6">
                            <p className="text-sm leading-relaxed text-[#E9EFF7]/86 sm:text-[15px]">
                              {item.summary}
                            </p>
                            <ul className="mt-4 space-y-2.5">
                              {item.responsibilities.map((resp, rIdx) => (
                                <li
                                  key={rIdx}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-[#94A6BE]"
                                >
                                  <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                    style={{ backgroundColor: item.accent }}
                                  />
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {item.highlights.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md border border-[#34445C]/80 bg-[#141E30]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#E9EFF7]/85"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
