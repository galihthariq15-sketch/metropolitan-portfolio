import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  X,
  Wrench,
  UserCheck,
  AlertCircle,
  CheckCircle2,
  FileText,
  Trophy,
} from 'lucide-react'

export function ProjectCard({ project, onSelect, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(project)
        }
      }}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E9EFF7]/10 bg-[#0D1526]/90 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2878FF]/60 hover:shadow-[0_20px_50px_rgba(8,13,24,0.7),0_0_0_1px_rgba(40,120,255,0.28),0_0_32px_rgba(40,120,255,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#55DDF5]"
    >
      {/* Image cover */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141E30]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526] via-[#0D1526]/20 to-transparent" />

        {/* Subtle corner project code */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-md border border-[#E9EFF7]/15 bg-[#080D18]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#E9EFF7] backdrop-blur-md">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
          {project.code}
        </div>
        <div className="absolute top-3.5 right-3.5 rounded-md border border-[#E9EFF7]/12 bg-[#080D18]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#94A6BE] backdrop-blur-md">
          {project.year}
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em]">
          <span style={{ color: project.accent }}>{project.category.toUpperCase()}</span>
          <span className="text-[#94A6BE]/75">{project.district.split('·')[0].trim()}</span>
        </div>

        <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-[#E9EFF7] transition-colors group-hover:text-white">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A6BE]">
          {project.summary}
        </p>

        {/* Tool tags (compact) */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="rounded border border-[#34445C]/70 bg-[#141E30]/75 px-2 py-1 font-mono text-[10px] text-[#E9EFF7]/80"
            >
              {tool}
            </span>
          ))}
          {project.tools.length > 3 && (
            <span className="rounded border border-[#34445C]/50 bg-[#141E30]/40 px-2 py-1 font-mono text-[10px] text-[#94A6BE]">
              +{project.tools.length - 3}
            </span>
          )}
        </div>

        {/* Footer link bar */}
        <div className="mt-6 flex items-center justify-between border-t border-[#E9EFF7]/8 pt-4 font-mono text-[11px] tracking-[0.1em] text-[#94A6BE] transition-colors group-hover:text-[#55DDF5]">
          <span>OPEN CASE BRIEF</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.article>
  )
}

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070E]/82 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E9EFF7]/15 bg-[#0B1221] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
          >
            {/* Top sticky header bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E9EFF7]/10 bg-[#0B1221]/92 px-6 py-4 backdrop-blur-xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em]">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
                <span className="text-[#E9EFF7]">{project.code}</span>
                <span className="text-[#34445C]">//</span>
                <span className="text-[#94A6BE]">{project.district}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E9EFF7]/15 bg-[#141E30]/80 text-[#E9EFF7] transition-colors hover:border-[#55DDF5]/60 hover:text-[#55DDF5]"
                aria-label="Close project detail"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hero image */}
            <div className="relative aspect-[16/8.2] w-full overflow-hidden bg-[#141E30]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-[#0B1221]/30 to-transparent" />
              <div className="absolute right-6 bottom-5 left-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p
                    className="font-mono text-[11px] tracking-[0.16em]"
                    style={{ color: project.accent }}
                  >
                    {project.category.toUpperCase()} · {project.year}
                  </p>
                  <h2
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#E9EFF7] sm:text-4xl"
                  >
                    {project.title}
                  </h2>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#94A6BE]">
                  {project.coords}
                </span>
              </div>
            </div>

            {/* Detail sections */}
            <div className="space-y-8 p-6 sm:p-8">
              {/* Overview */}
              <div>
                <h3 className="mb-2.5 font-mono text-[11px] tracking-[0.18em] text-[#55DDF5]">
                  01 // PROJECT OVERVIEW
                </h3>
                <p className="text-[15px] leading-relaxed text-[#E9EFF7]/88">
                  {project.overview}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-[#E9EFF7]/10 bg-[#141E30]/55 p-5">
                  <h4 className="mb-2.5 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#F59E42]">
                    <AlertCircle className="h-4 w-4" />
                    PROBLEM
                  </h4>
                  <p className="text-sm leading-relaxed text-[#94A6BE]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[#2878FF]/25 bg-[#2878FF]/8 p-5">
                  <h4 className="mb-2.5 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#55DDF5]">
                    <CheckCircle2 className="h-4 w-4" />
                    SOLUTION
                  </h4>
                  <p className="text-sm leading-relaxed text-[#E9EFF7]/88">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Role & Tools */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                <div className="rounded-xl border border-[#E9EFF7]/10 bg-[#0D1526]/80 p-5 md:col-span-5">
                  <h4 className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#94A6BE]">
                    <UserCheck className="h-4 w-4 text-[#2878FF]" />
                    ROLE
                  </h4>
                  <p className="font-display text-base font-semibold text-[#E9EFF7]">
                    {project.role}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E9EFF7]/10 bg-[#0D1526]/80 p-5 md:col-span-7">
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#94A6BE]">
                    <Wrench className="h-4 w-4 text-[#55DDF5]" />
                    TOOLS &amp; TECHNOLOGIES
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-[#34445C] bg-[#141E30]/90 px-2.5 py-1 font-mono text-[11px] text-[#E9EFF7]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Documentation deliverables */}
              <div className="rounded-xl border border-[#E9EFF7]/10 bg-[#0D1526]/70 p-5">
                <h4 className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#94A6BE]">
                  <FileText className="h-4 w-4 text-[#2878FF]" />
                  DOCUMENTATION &amp; DELIVERABLES
                </h4>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#E9EFF7]/85">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-[#E9EFF7]/8 pt-3 font-mono text-[11px] text-[#94A6BE]">
                  {project.documentationNote}
                </p>
              </div>

              {/* Outcome */}
              <div className="rounded-xl border border-[#55DDF5]/25 bg-gradient-to-r from-[#2878FF]/12 to-[#55DDF5]/8 p-5">
                <h4 className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#55DDF5]">
                  <Trophy className="h-4 w-4" />
                  FINAL OUTCOME
                </h4>
                <p className="text-sm leading-relaxed text-[#E9EFF7]/92 sm:text-[15px]">
                  {project.outcome}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectCard
