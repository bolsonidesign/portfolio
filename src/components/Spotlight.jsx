import { useRef, useState } from 'react'
import { motion } from 'motion/react'

export function Spotlight({ className = "", size = 96 }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const handleMouseEnter = () => {
    setOpacity(1)
  }

  const handleMouseLeave = () => {
    setOpacity(0)
  }

  return (
    <motion.div
      className={`pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-500 ${className}`}
      style={{
        background: `radial-gradient(${size}px circle at ${position.x}px ${position.y}px, white, transparent 60%)`,
        opacity,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    />
  )
}

export function SpotlightBorder({ children, className = "", size = 96 }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const handleMouseEnter = () => {
    setOpacity(1)
  }

  const handleMouseLeave = () => {
    setOpacity(0)
  }

  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-zinc-300/30 p-[1px] ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-lg opacity-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(${size}px circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.8), transparent 60%)`,
          opacity,
        }}
      />
      <div className="relative rounded-lg border border-zinc-200 bg-white p-6 hover:border-zinc-300 transition-colors">
        {children}
      </div>
    </div>
  )
}