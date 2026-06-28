'use client'

import { useRef, useState, type ReactNode } from 'react'

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** Maximum rotation in degrees on each axis. */
  max?: number
}

export default function TiltCard({
  children,
  className,
  max = 10,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState<string>('')
  const [glossX, setGlossX] = useState(50)
  const [glossY, setGlossY] = useState(50)
  const [hovered, setHovered] = useState(false)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * 2 * max
    const rotateX = -(py - 0.5) * 2 * max
    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`
    )
    // gloss moves opposite to tilt
    setGlossX((1 - px) * 100)
    setGlossY((1 - py) * 100)
  }

  const handleLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)')
    setHovered(false)
    setGlossX(50)
    setGlossY(50)
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={{
        transform,
        transition: 'transform 0.3s ease-out, box-shadow 0.3s ease-out',
        transformStyle: 'preserve-3d',
        boxShadow: hovered
          ? '0 16px 48px rgba(59,130,246,0.22)'
          : '0 4px 24px rgba(0,0,0,0.3)',
        position: 'relative',
      }}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background: `radial-gradient(circle at ${glossX}% ${glossY}%, rgba(255,255,255,0.10), transparent 55%)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s ease-out',
        }}
      />
    </div>
  )
}
