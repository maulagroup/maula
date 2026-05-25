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
        className="fixed top-10 left-10 z-50"
      >
        <h1 className="text-2xl font-light tracking-[0.3em] text-blue-200/80">
          MAULA ECOSYSTEM
        </h1>
      </motion.div>
    </div>
  )
}
