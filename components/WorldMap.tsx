'use client'

import { motion } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'

interface Node {
  id: number
  x: number
  y: number
  size: number
  isMajor: boolean
  pulseDelay: number
  blinkDelay: number
  blinkDuration: number
}

interface Connection {
  id: number
  x1: number
  y1: number
  x2: number
  y2: number
  glowDelay: number
  glowDuration: number
}

export default function WorldMap() {
  const [nodes, setNodes] = useState<Node[]>([])
  const [connections, setConnections] = useState<Connection[]>([])
  const [isMounted, setIsMounted] = useState(false)
  const containerRef = useRef<SVGSVGElement>(null)
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 })

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  useEffect(() => {
    const newNodes: Node[] = []
    const newConnections: Connection[] = []

    const majorCities = [
      { x: 0.18, y: 0.32 },
      { x: 0.22, y: 0.38 },
      { x: 0.48, y: 0.30 },
      { x: 0.52, y: 0.35 },
      { x: 0.78, y: 0.42 },
      { x: 0.82, y: 0.50 },
      { x: 0.20, y: 0.55 },
      { x: 0.50, y: 0.55 },
      { x: 0.55, y: 0.60 },
      { x: 0.75, y: 0.70 },
    ]

    majorCities.forEach((city, i) => {
      newNodes.push({
        id: i,
        x: city.x * dimensions.width,
        y: city.y * dimensions.height,
        size: 8,
        isMajor: true,
        pulseDelay: i * 0.5,
        blinkDelay: Math.random() * 5,
        blinkDuration: 1 + Math.random() * 2,
      })
    })

    const minorNodeLocations = [
      { x: 0.15, y: 0.30 }, { x: 0.25, y: 0.35 }, { x: 0.45, y: 0.28 }, { x: 0.50, y: 0.32 },
      { x: 0.75, y: 0.40 }, { x: 0.80, y: 0.45 }, { x: 0.18, y: 0.52 }, { x: 0.22, y: 0.58 },
      { x: 0.48, y: 0.52 }, { x: 0.52, y: 0.58 }, { x: 0.56, y: 0.62 }, { x: 0.72, y: 0.68 },
      { x: 0.78, y: 0.72 }, { x: 0.12, y: 0.38 }, { x: 0.28, y: 0.40 }, { x: 0.42, y: 0.35 },
      { x: 0.55, y: 0.38 }, { x: 0.85, y: 0.48 }, { x: 0.16, y: 0.60 }, { x: 0.45, y: 0.60 },
      { x: 0.60, y: 0.55 }, { x: 0.70, y: 0.75 }, { x: 0.10, y: 0.42 }, { x: 0.30, y: 0.45 },
      { x: 0.58, y: 0.32 }, { x: 0.88, y: 0.55 }, { x: 0.24, y: 0.65 }, { x: 0.50, y: 0.68 },
    ]

    minorNodeLocations.forEach((loc, i) => {
      newNodes.push({
        id: majorCities.length + i,
        x: loc.x * dimensions.width,
        y: loc.y * dimensions.height,
        size: 2 + Math.random() * 3,
        isMajor: false,
        pulseDelay: Math.random() * 3,
        blinkDelay: Math.random() * 5,
        blinkDuration: 1 + Math.random() * 3,
      })
    })

    for (let i = 0; i < 80; i++) {
      const node1 = newNodes[Math.floor(Math.random() * newNodes.length)]
      const node2 = newNodes[Math.floor(Math.random() * newNodes.length)]
      if (node1.id !== node2.id) {
        const dx = node1.x - node2.x
        const dy = node1.y - node2.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (distance < Math.min(dimensions.width, dimensions.height) * 0.4) {
          newConnections.push({
            id: i,
            x1: node1.x,
            y1: node1.y,
            x2: node2.x,
            y2: node2.y,
            glowDelay: Math.random() * 10,
            glowDuration: 2 + Math.random() * 4,
          })
        }
      }
    }

    setNodes(newNodes)
    setConnections(newConnections)
  }, [dimensions])

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <svg
        ref={containerRef}
        width="100%"
        height="100%"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        className="opacity-90"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="majorNodeGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="1" />
            <stop offset="100%" stopColor="#1e40af" stopOpacity="0" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g fill="none" stroke="#1e3a5f" strokeWidth="0.6" opacity="0.4" filter="url(#softGlow)">
          <path d="M230 200 Q280 180 320 200 Q360 220 400 200 Q440 180 480 200 Q520 220 560 200 L580 220 Q600 250 620 280 Q640 310 660 340 L680 370 Q700 400 720 430 Q740 460 760 490 L780 520 Q800 550 820 580 Q840 610 860 640 L880 670 Q900 700 920 730 Q940 760 960 790" />
          <path d="M180 220 Q220 240 260 260 Q300 280 340 300 L380 320 Q420 340 460 360 Q500 380 540 400 L580 420 Q620 440 660 460 Q700 480 740 500 L780 520 Q820 540 860 560 Q900 580 940 600" />
          <path d="M200 300 Q240 320 280 340 Q320 360 360 380 L400 400 Q440 420 480 440 Q520 460 560 480 L600 500 Q640 520 680 540 Q720 560 760 580" />
          <path d="M250 400 Q290 420 330 440 Q370 460 410 480 L450 500 Q490 520 530 540 Q570 560 610 580" />
          <path d="M300 500 Q340 520 380 540 Q420 560 460 580" />
        </g>

        <g fill="none" stroke="#1e3a5f" strokeWidth="0.5" opacity="0.3">
          <path d="M150 180 Q200 160 250 180 Q300 200 350 180 Q400 160 450 180 Q500 200 550 180 Q600 160 650 180 Q700 200 750 180 Q800 160 850 180 Q900 200 950 180" />
          <path d="M140 230 Q190 210 240 230 Q290 250 340 230 Q390 210 440 230 Q490 250 540 230 Q590 210 640 230 Q690 250 740 230 Q790 210 840 230 Q890 250 940 230" />
          <path d="M130 280 Q180 260 230 280 Q280 300 330 280 Q380 260 430 280 Q480 300 530 280 Q580 260 630 280 Q680 300 730 280 Q780 260 830 280 Q880 300 930 280" />
          <path d="M120 330 Q170 310 220 330 Q270 350 320 330 Q370 310 420 330 Q470 350 520 330 Q570 310 620 330 Q670 350 720 330 Q770 310 820 330 Q870 350 920 330" />
          <path d="M110 380 Q160 360 210 380 Q260 400 310 380 Q360 360 410 380 Q460 400 510 380 Q560 360 610 380 Q660 400 710 380 Q760 360 810 380 Q860 400 910 380" />
          <path d="M100 430 Q150 410 200 430 Q250 450 300 430 Q350 410 400 430 Q450 450 500 430 Q550 410 600 430 Q650 450 700 430 Q750 410 800 430 Q850 450 900 430" />
          <path d="M90 480 Q140 460 190 480 Q240 500 290 480 Q340 460 390 480 Q440 500 490 480 Q540 460 590 480 Q640 500 690 480 Q740 460 790 480 Q840 500 890 480" />
          <path d="M80 530 Q130 510 180 530 Q230 550 280 530 Q330 510 380 530 Q430 550 480 530 Q530 510 580 530 Q630 550 680 530 Q730 510 780 530 Q830 550 880 530" />
        </g>

        {connections.map((conn) => (
          <g key={conn.id}>
            <motion.line
              x1={conn.x1}
              y1={conn.y1}
              x2={conn.x2}
              y2={conn.y2}
              stroke="#1e3a5f"
              strokeWidth="0.5"
              opacity="0.3"
            />
            <motion.line
              x1={conn.x1}
              y1={conn.y1}
              x2={conn.x2}
              y2={conn.y2}
              stroke="#60a5fa"
              strokeWidth="0.8"
              animate={{
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: conn.glowDuration,
                repeat: Infinity,
                delay: conn.glowDelay,
                ease: 'easeInOut',
              }}
            />
          </g>
        ))}

        {nodes.map((node) => (
          <motion.g 
            key={node.id}
            style={{ cursor: 'pointer' }}
            whileHover={{ scale: 1.5 }}
          >
            {node.isMajor && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={20}
                fill="url(#majorNodeGradient)"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: node.pulseDelay,
                  ease: 'easeInOut',
                }}
              />
            )}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.size}
              fill={node.isMajor ? '#60a5fa' : '#3b82f6'}
              filter="url(#glow)"
              animate={{
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: node.blinkDuration,
                repeat: Infinity,
                delay: node.blinkDelay,
                ease: 'easeInOut',
              }}
            />
            {node.isMajor && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size}
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2"
                initial={{ scale: 1, opacity: 0 }}
                whileHover={{
                  scale: 3,
                  opacity: [0.8, 0],
                }}
                transition={{
                  duration: 1,
                  ease: 'easeOut',
                }}
              />
            )}
          </motion.g>
        ))}
      </svg>
    </div>
  )
}
