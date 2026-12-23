import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects, projectCategories } from '../data/projects'
import { ProjectCard, ProjectModal } from './ProjectCard'

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory)

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[#E9EFF7]/8 bg-[#090F1D] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 city-grid-bg opacity-25" />
      <div className="pointer-events-none absolute top-0 right-1/4 h-[420px] w-[620px] rounded-full bg-[#2878FF]/8 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#E9EFF7]/10 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#55DDF5]">
              <span className="h-px w-7 bg-[#55DDF5]/70" />
              DISTRICT 03 · INNOVATION DISTRICT
            </p>
            <h2 className="font-display text-4xl font-bold tracking-[-0.025em] text-[#E9EFF7] sm:text-5xl">
              Selected Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#94A6BE]">
            Klik setiap kartu proyek untuk membuka ringkasan detail mencakup masalah, solusi teknis, perangkat, peran, dokumentasi, dan hasil akhir.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg border px-4 py-2 font-mono text-[11px] tracking-[0.08em] transition-all duration-200 ${
                  active
                    ? 'border-[#2878FF] bg-[#2878FF] text-white shadow-[0_8px_24px_rgba(40,120,255,0.28)]'
                    : 'border-[#E9EFF7]/10 bg-[#141E30]/60 text-[#94A6BE] hover:border-[#55DDF5]/45 hover:text-[#E9EFF7]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
