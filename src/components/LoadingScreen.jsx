import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ onComplete }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 1450)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="metropolis-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080D18]"
          aria-label="Loading METROPOLIS portfolio"
        >
          <div className="absolute inset-0 city-grid-bg opacity-40" />

          <div className="relative flex flex-col items-center">
            {/* Animated skyscraper blueprint lines forming */}
            <svg
              width="220"
              height="112"
              viewBox="0 0 220 112"
              fill="none"
              className="mb-7 overflow-visible"
            >
              {/* Baseline */}
              <motion.path
                d="M10 100 H210"
                stroke="#34445C"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
              {/* Building silhouettes drawing in */}
              <motion.path
                d="M28 100 V62 H54 V100"
                stroke="#2878FF"
                strokeWidth="1.75"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M62 100 V34 L76 26 L90 34 V100"
                stroke="#55DDF5"
                strokeWidth="1.75"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M98 100 V16 L116 8 L134 16 V100"
                stroke="#E9EFF7"
                strokeWidth="1.85"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M142 100 V40 H168 V100"
                stroke="#2878FF"
                strokeWidth="1.75"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.68, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M176 100 V58 H196 V100"
                stroke="#34445C"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Beacon dot */}
              <motion.circle
                cx="116"
                cy="24"
                r="2.6"
                fill="#55DDF5"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.85 }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-lg font-semibold tracking-[0.32em] text-[#E9EFF7]"
            >
              METROPOLIS
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="mt-2 font-mono text-[11px] tracking-[0.18em] text-[#94A6BE]"
            >
              7.7713° S · 110.3775° E — INITIALIZING DISTRICTS
            </motion.p>

            {/* Thin progress bar */}
            <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-[#141E30]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#2878FF] to-[#55DDF5]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false)
                onComplete?.()
              }}
              className="mt-6 font-mono text-[11px] tracking-[0.16em] text-[#94A6BE]/70 transition-colors hover:text-[#55DDF5]"
            >
              SKIP INTRO
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
