'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  // Stay hidden until the first real pointer movement so there is never a stray
  // dot parked at a default position on load.
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches
    if (!isFinePointer) return

    setEnabled(true)
    document.body.classList.add('custom-cursor-active')

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { x: mouse.x, y: mouse.y }

    let shown = false
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!shown) {
        shown = true
        ring.x = mouse.x
        ring.y = mouse.y
        setVisible(true)
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%)`
      }
    }

    const isInteractive = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false
      return !!el.closest('a, button, input, textarea, select, [role="button"]')
    }

    const onOver = (e: MouseEvent) => setHovering(isInteractive(e.target))

    let raf = 0
    const lerp = () => {
      ring.x += (mouse.x - ring.x) * 0.08
      ring.y += (mouse.y - ring.y) * 0.08
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(lerp)
    }
    raf = requestAnimationFrame(lerp)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full transition-[width,height,background-color,opacity] duration-200"
        style={{
          width: hovering ? 12 : 8,
          height: hovering ? 12 : 8,
          backgroundColor: hovering ? '#3B82F6' : '#06B6D4',
          opacity: visible ? 1 : 0,
        }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border transition-[width,height,border-color,opacity] duration-200"
        style={{
          width: hovering ? 32 : 20,
          height: hovering ? 32 : 20,
          borderColor: hovering
            ? 'rgba(59,130,246,0.6)'
            : 'rgba(6,182,212,0.3)',
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  )
}
