import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Compass, Layers } from 'lucide-react'
import { profile } from '../data/profile'

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#E9EFF7]/8 bg-[#080D18] py-24 sm:py-32"
    >
      {/* Architectural glass facade backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/architecture.webp"
          alt=""
          role="presentation"
          className="h-full w-full object-cover object-center opacity-[0.17]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080D18] via-[#080D18]/78 to-[#080D18]" />
        <div className="absolute inset-0 city-grid-bg opacity-28" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-[#E9EFF7]/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#55DDF5]">
              <span className="h-px w-7 bg-[#55DDF5]/70" />
              DISTRICT 02 · CENTRAL DISTRICT
            </p>
            <h2 className="font-display text-4xl font-bold tracking-[-0.025em] text-[#E9EFF7] sm:text-5xl">
              About &amp; Profile
            </h2>
          </div>
          <p className="font-mono text-xs tracking-[0.12em] text-[#94A6BE]">
            SECTOR: IDENTITY // {profile.coordinates}
          </p>
        </motion.div>

        {/* Main digital info layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait card */}
          <motion.div
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="coord-frame glass-panel overflow-hidden rounded-2xl p-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#141E30]">
                <img
                  src="/images/profile.webp"
                  alt="Galih Thaariq Hidayat portrait"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D18]/90 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#55DDF5]">
                      RESIDENT ENGINEER
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-[#E9EFF7]">
                      {profile.shortName}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#94A6BE]">
                    ID · UGM-TRI
                  </span>
                </div>
              </div>

              {/* Compact biodata footer strip */}
              <div className="mt-3 grid grid-cols-2 gap-3 px-1 pb-1 font-mono text-[11px]">
                <div className="rounded-lg border border-[#E9EFF7]/8 bg-[#0D1526]/70 px-3 py-2.5">
                  <span className="block text-[10px] tracking-[0.12em] text-[#94A6BE]">
                    BASE
                  </span>
                  <span className="mt-0.5 block text-[#E9EFF7]">{profile.location}</span>
                </div>
                <div className="rounded-lg border border-[#E9EFF7]/8 bg-[#0D1526]/70 px-3 py-2.5">
                  <span className="block text-[10px] tracking-[0.12em] text-[#94A6BE]">
                    FOCUS
                  </span>
                  <span className="mt-0.5 block text-[#55DDF5]">Infra &amp; Design</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Bio, Education, Interests, Stats */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <motion.div
              variants={fadeUp}
              custom={0.18}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-6"
            >
              <h3 className="font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-[#E9EFF7] sm:text-3xl">
                Memadukan rekayasa infrastruktur digital dengan kepekaan visual perkotaan modern.
              </h3>
              <div className="space-y-4 text-[15px] leading-relaxed text-[#94A6BE] sm:text-base">
                {profile.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Education & Location architectural card */}
            <motion.div
              variants={fadeUp}
              custom={0.26}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2878FF]/30 bg-[#2878FF]/12 text-[#55DDF5]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#94A6BE]">
                      EDUCATION
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-[#E9EFF7]">
                      {profile.university}
                    </p>
                    <p className="mt-0.5 text-sm text-[#94A6BE]">
                      {profile.faculty}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#55DDF5]/25 bg-[#55DDF5]/10 text-[#55DDF5]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#94A6BE]">
                      DISCIPLINE
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-[#E9EFF7]">
                      Tech · Organization · Design
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-[#94A6BE]">
                      <MapPin className="h-3.5 w-3.5 text-[#2878FF]" />
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Areas of interest */}
              <div className="mt-6 border-t border-[#E9EFF7]/8 pt-5">
                <p className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#94A6BE]">
                  <Layers className="h-3.5 w-3.5 text-[#2878FF]" />
                  CORE INTERESTS
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#34445C]/80 bg-[#141E30]/75 px-3 py-1.5 text-xs font-medium text-[#E9EFF7]/90 transition-colors hover:border-[#55DDF5]/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Real experience stats */}
            <motion.div
              variants={fadeUp}
              custom={0.34}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {profile.stats.map((stat) => (
                <div
                  key={stat.code}
                  className="rounded-xl border border-[#E9EFF7]/10 bg-[#0D1526]/85 p-4 transition-colors hover:border-[#2878FF]/45"
                >
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#55DDF5]/80">
                    {stat.code}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[#E9EFF7] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#94A6BE]">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
