'use client'

import { useState, useEffect } from 'react'

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const wedding = new Date('2026-12-12T17:00:00').getTime()

    const update = () => {
      const now = Date.now()
      const diff = wedding - now
      if (diff <= 0) return

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }

    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ]

  return (
    <section
      className="py-20 px-6 text-center"
      style={{ background: 'linear-gradient(180deg, #0f0000 0%, #1a0006 100%)' }}
    >
      <p
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: '2rem',
          color: '#e8c96c',
          marginBottom: '1rem',
        }}
      >
        Counting Down to Forever
      </p>
      <div className="gold-divider mb-10" />

      <div className="flex justify-center gap-6 md:gap-10 flex-wrap">
        {units.map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center">
            <div
              className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-sm relative"
              style={{
                background: 'rgba(201,162,39,0.08)',
                border: '1px solid rgba(201,162,39,0.4)',
                boxShadow: '0 0 20px rgba(201,162,39,0.1)',
              }}
            >
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  fontWeight: 700,
                  color: '#e8c96c',
                }}
              >
                {String(value).padStart(2, '0')}
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '0.7rem',
                letterSpacing: '0.25em',
                color: 'rgba(255,255,255,0.4)',
                marginTop: '0.75rem',
              }}
            >
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
