'use client'

import { motion } from 'framer-motion'
import BackgroundGlow from '@/components/BackgroundGlow'
import MouseGlow from '@/components/MouseGlow'
import WorldMap from '@/components/WorldMap'

export default function Home() {
  return (
    <div className="fixed inset-0 bg-slate-950 overflow-hidden">
      <BackgroundGlow />
      <MouseGlow />
      <WorldMap />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
        className="fixed top-10 left-10 z-50 flex flex-col gap-6"
      >
        <h1 className="text-2xl font-light tracking-[0.3em] text-blue-200/80">
          MAULA ECOSYSTEM
        </h1>
        
        <a href="https://portal.maula.id" target="_self" rel="noopener noreferrer">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-400/30 rounded-full text-blue-200/90 font-light tracking-wider backdrop-blur-sm hover:from-blue-500/30 hover:to-cyan-500/30 transition-all duration-300"
          >
            Start
          </motion.button>
        </a>
      </motion.div>
    </div>
  )
}
