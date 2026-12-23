import { useState } from 'react'
import { motion } from 'framer-motion'
import { Radio, ArrowRight } from 'lucide-react'
import { transitLines } from '../data/skills'

const labelOffsets = {
  vlan: { dx: 0, dy: -22 },
  ospf: { dx: 0, dy: -22 },
  mikrotik: { dx: 0, dy: -26 },
  'packet-tracer': { dx: 0, dy: 27 },
  linux: { dx: 0, dy: -22 },
  subnetting: { dx: 0, dy: 27 },
  'html-css': { dx: 0, dy: -22 },
  js: { dx: 0, dy: 28 },
  react: { dx: 0, dy: 28 },
  python: { dx: 0, dy: 28 },
  git: { dx: 0, dy: 28 },
  cpp: { dx: 0, dy: 28 },
  figma: { dx: 0, dy: -22 },
  branding: { dx: 0, dy: 28 },
  typography: { dx: 0, dy: -26 },
  photoshop: { dx: 0, dy: -22 },
  illustrator: { dx: 0, dy: 28 },
  'art-dir': { dx: 0, dy: -22 },
  esp32: { dx: 0, dy: 28 },
  sensors: { dx: 0, dy: 28 },
  iot: { dx: 0, dy: 28 },
  actuator: { dx: 0, dy: 28 },
  pid: { dx: 0, dy: 28 },
}

export default function SkillMap() {
  const [activeLineId, setActiveLineId] = useState('all')
  const [selectedStation, setSelectedStation] = useState({
    ...transitLines[0].stations[2],
    label: 'MikroTik RouterOS',
    lineName: transitLines[0].name,
    domain: transitLines[0].domain,
    color: transitLines[0].color,
    code: transitLines[0].code,
    lineDescription: transitLines[0].description,
  })

  const selectLine = (lineId) => {
    setActiveLineId(lineId)
    if (lineId !== 'all') {
      const found = transitLines.find((l) => l.id === lineId)
      if (found) {
        const s = found.stations[0]
        setSelectedStation({
          ...s,
          lineName: found.name,
          domain: found.domain,
          color: found.color,
          code: found.code,
          lineDescription: found.description,
        })
      }
    }
  }

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[#E9EFF7]/8 bg-[#080D18] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 city-grid-fine opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#E9EFF7]/10 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#55DDF5]">
              <span className="h-px w-7 bg-[#55DDF5]/70" />
              DISTRICT 04 · TECH DISTRICT
            </p>
            <h2 className="font-display text-4xl font-bold tracking-[-0.025em] text-[#E9EFF7] sm:text-5xl">
              Metropolitan Skill Map
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#94A6BE]">
            Visualisasi keahlian seperti peta jalur MRT metropolitan. Pilih jalur atau klik stasiun untuk melihat fokus kemampuan dan proyek terkait.
          </p>
        </motion.div>

        {/* Line selector legend */}
        <div className="mb-8 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => selectLine('all')}
            className={`rounded-lg border px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] transition-all ${
              activeLineId === 'all'
                ? 'border-[#E9EFF7]/40 bg-[#141E30] text-[#E9EFF7]'
                : 'border-[#E9EFF7]/10 bg-[#0D1526]/60 text-[#94A6BE] hover:text-[#E9EFF7]'
            }`}
          >
            ALL LINES
          </button>
          {transitLines.map((line) => {
            const isSelected = activeLineId === line.id
            return (
              <button
                key={line.id}
                type="button"
                onClick={() => selectLine(line.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-[11px] tracking-[0.06em] transition-all ${
                  isSelected
                    ? 'bg-[#141E30] text-[#E9EFF7]'
                    : 'border-[#E9EFF7]/10 bg-[#0D1526]/60 text-[#94A6BE] hover:text-[#E9EFF7]'
                }`}
                style={{
                  borderColor: isSelected ? line.color : undefined,
                }}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: line.color }}
                />
                <span className="font-semibold text-[#E9EFF7]">{line.code}</span>
                <span>{line.domain}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive MRT Map + Inspector Card */}
        <div className="grid grid-cols-1 gap-7 xl:grid-cols-12">
          <div className="coord-frame overflow-x-auto rounded-2xl border border-[#E9EFF7]/10 bg-[#0B1221]/92 p-4 sm:p-6 xl:col-span-8">
            <div className="min-w-[680px]">
              <svg
                viewBox="0 0 1000 620"
                className="h-auto w-full"
                role="img"
                aria-label="Metropolitan transit style skill map"
              >
                <defs>
                  <pattern
                    id="mrt-grid"
                    width="50"
                    height="50"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 50 0 L 0 0 0 50"
                      fill="none"
                      stroke="rgba(52,68,92,0.22)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="1000" height="620" fill="url(#mrt-grid)" rx="12" />

                {/* Faint city district water/river curve */}
                <path
                  d="M 0 385 Q 240 345 480 410 T 1000 390"
                  fill="none"
                  stroke="rgba(40,120,255,0.06)"
                  strokeWidth="26"
                  strokeLinecap="round"
                />

                <text x="28" y="42" fill="#94A6BE" fontSize="11" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
                  METRO TRANSIT SCHEMATIC // TECH DISTRICT
                </text>
                <text x="835" y="42" fill="#55DDF5" fontSize="11" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.5">
                  REV 2026.1
                </text>

                {/* Draw each transit line quickly and smoothly */}
                {transitLines.map((line, lineIdx) => {
                  const dimmed = activeLineId !== 'all' && activeLineId !== line.id
                  return (
                    <g
                      key={line.id}
                      style={{
                        opacity: dimmed ? 0.18 : 1,
                        transition: 'opacity 280ms ease',
                      }}
                    >
                      <motion.path
                        d={line.path}
                        fill="none"
                        stroke={line.color}
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={0.14}
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.62, delay: lineIdx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      />
                      <motion.path
                        d={line.path}
                        fill="none"
                        stroke={line.color}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.56, delay: lineIdx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      />
                      {(() => {
                        const first = line.stations[0]
                        return (
                          <g transform={`translate(${Math.max(first.x - 86, 18)}, ${first.y - 11})`}>
                            <rect width="32" height="22" rx="5" fill={line.color} />
                            <text
                              x="16"
                              y="15"
                              textAnchor="middle"
                              fill="#080D18"
                              fontSize="10"
                              fontWeight="700"
                              fontFamily="IBM Plex Mono, monospace"
                            >
                              {line.code}
                            </text>
                          </g>
                        )
                      })()}
                    </g>
                  )
                })}

                {/* Draw interactive stations on top with crisp haloed labels */}
                {transitLines.map((line, lineIdx) => {
                  const dimmed = activeLineId !== 'all' && activeLineId !== line.id
                  return line.stations.map((station) => {
                    const isSelected = selectedStation?.id === station.id
                    const offset = labelOffsets[station.id] || { dx: 0, dy: -22 }
                    const shouldShowLabel =
                      !station.hideMapLabel || (activeLineId === line.id)
                    const displayLabel =
                      activeLineId === line.id && station.id === 'mikrotik'
                        ? 'MikroTik RouterOS'
                        : activeLineId === line.id && station.id === 'typography'
                          ? 'Editorial Grid'
                          : station.label
                    return (
                      <motion.g
                        key={station.id}
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: dimmed ? 0.22 : 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: 0.2 + lineIdx * 0.06 }}
                        onClick={() =>
                          setSelectedStation({
                            ...station,
                            label: station.id === 'mikrotik' ? 'MikroTik RouterOS' : station.id === 'typography' ? 'Editorial Grid' : station.label,
                            lineName: line.name,
                            domain: line.domain,
                            color: line.color,
                            code: line.code,
                            lineDescription: line.description,
                          })
                        }
                        onMouseEnter={() =>
                          setSelectedStation({
                            ...station,
                            label: station.id === 'mikrotik' ? 'MikroTik RouterOS' : station.id === 'typography' ? 'Editorial Grid' : station.label,
                            lineName: line.name,
                            domain: line.domain,
                            color: line.color,
                            code: line.code,
                            lineDescription: line.description,
                          })
                        }
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`${displayLabel} — ${line.domain}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setSelectedStation({
                              ...station,
                              label: station.id === 'mikrotik' ? 'MikroTik RouterOS' : station.id === 'typography' ? 'Editorial Grid' : station.label,
                              lineName: line.name,
                              domain: line.domain,
                              color: line.color,
                              code: line.code,
                              lineDescription: line.description,
                            })
                          }
                        }}
                      >
                        {isSelected && (
                          <circle
                            cx={station.x}
                            cy={station.y}
                            r="16"
                            fill="none"
                            stroke={line.color}
                            strokeWidth="2"
                            opacity="0.65"
                          />
                        )}
                        <circle
                          cx={station.x}
                          cy={station.y}
                          r={station.hub ? 9.5 : 7}
                          fill="#080D18"
                          stroke={isSelected ? '#E9EFF7' : line.color}
                          strokeWidth={station.hub ? 3.5 : 2.8}
                        />
                        {station.hub && (
                          <circle cx={station.x} cy={station.y} r="3" fill="#E9EFF7" />
                        )}
                        {shouldShowLabel && (
                          <text
                            x={station.x + offset.dx}
                            y={station.y + offset.dy}
                            textAnchor="middle"
                            fill={isSelected ? '#FFFFFF' : '#E9EFF7'}
                            stroke="#0B1221"
                            strokeWidth="5"
                            strokeLinejoin="round"
                            paintOrder="stroke fill"
                            fontSize={isSelected ? '12.2' : '11.3'}
                            fontWeight={isSelected ? '600' : '500'}
                            fontFamily="Inter, sans-serif"
                          >
                            {displayLabel}
                          </text>
                        )}
                      </motion.g>
                    )
                  })
                })}
              </svg>
            </div>
          </div>

          {/* Right station inspector panel */}
          <div className="flex flex-col gap-5 xl:col-span-4">
            <motion.div
              key={selectedStation.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-panel flex flex-1 flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em]"
                    style={{ color: selectedStation.color }}
                  >
                    <Radio className="h-3.5 w-3.5" />
                    {selectedStation.code} · {selectedStation.lineName.toUpperCase()}
                  </span>
                  <span className="rounded border border-[#E9EFF7]/12 bg-[#141E30]/90 px-2 py-0.5 font-mono text-[10px] text-[#94A6BE]">
                    {selectedStation.level}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-[#E9EFF7]">
                  {selectedStation.label}
                </h3>
                <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-[#94A6BE]">
                  DOMAIN: {selectedStation.domain.toUpperCase()}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#94A6BE]">
                  {selectedStation.lineDescription}
                </p>

                <div className="mt-6 rounded-xl border border-[#E9EFF7]/10 bg-[#0D1526]/80 p-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#94A6BE]">
                    CONNECTED PROJECT / CONTEXT
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 font-display text-sm font-semibold text-[#E9EFF7]">
                    <ArrowRight className="h-3.5 w-3.5" style={{ color: selectedStation.color }} />
                    {selectedStation.related}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#E9EFF7]/8 pt-5 font-mono text-[10px] tracking-[0.12em] text-[#94A6BE]">
                <div>
                  <span className="block text-[#E9EFF7]/90">04 LINES</span>
                  <span>ACTIVE NETWORK</span>
                </div>
                <div className="text-right">
                  <span className="block text-[#E9EFF7]/90">INTERCHANGE</span>
                  <span>CROSS-DISCIPLINE</span>
                </div>
              </div>
            </motion.div>

            {/* Quick line summary cards */}
            <div className="grid grid-cols-2 gap-3">
              {transitLines.map((line) => (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => selectLine(line.id)}
                  className="rounded-xl border border-[#E9EFF7]/10 bg-[#0D1526]/80 p-3.5 text-left transition-colors hover:border-[#E9EFF7]/28"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-6 rounded-full"
                      style={{ backgroundColor: line.color }}
                    />
                    <span className="font-mono text-[10px] text-[#94A6BE]">{line.code}</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold text-[#E9EFF7]">
                    {line.domain}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#94A6BE]">
                    {line.stations.length} stations
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
