'use client'

import { useEffect, useRef } from 'react'

interface Petal {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  color: string
  rotation: number
}

export default function Petals() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const colors = [
      'rgba(201, 162, 39, 0.6)',
      'rgba(255, 200, 150, 0.5)',
      'rgba(220, 100, 100, 0.4)',
      'rgba(255, 230, 180, 0.5)',
      'rgba(180, 80, 80, 0.4)',
    ]

    const petals: HTMLElement[] = []

    for (let i = 0; i < 30; i++) {
      const petal = document.createElement('div')
      const size = Math.random() * 14 + 6
      const x = Math.random() * 100
      const duration = Math.random() * 12 + 8
      const delay = Math.random() * 15
      const color = colors[Math.floor(Math.random() * colors.length)]

      petal.style.cssText = `
        position: fixed;
        left: ${x}vw;
        top: -20px;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50% 0 50% 0;
        pointer-events: none;
        z-index: 2;
        animation: petalDrop ${duration}s ${delay}s linear infinite;
        transform-origin: center;
        will-change: transform;
      `
      container.appendChild(petal)
      petals.push(petal)
    }

    const style = document.createElement('style')
    style.textContent = `
      @keyframes petalDrop {
        0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
        5% { opacity: 1; }
        85% { opacity: 0.6; }
        100% { transform: translateY(105vh) rotate(${Math.random() * 720 - 360}deg); opacity: 0; }
      }
    `
    document.head.appendChild(style)

    return () => {
      petals.forEach(p => p.remove())
      style.remove()
    }
  }, [])

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-10 overflow-hidden" />
}
