'use client'

import { useState, useEffect, useRef } from 'react'

export default function HeroSection() {
  const [curtainOpen, setCurtainOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleOpen = () => {
    setCurtainOpen(true)
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0
      audio.play().then(() => {
        let vol = 0
        const fadeIn = setInterval(() => {
          vol = Math.min(vol + 0.05, 0.8)
          audio.volume = vol
          if (vol >= 0.8) clearInterval(fadeIn)
        }, 150)
      }).catch(() => {})
    }
  }

  if (!mounted) return null

  return (
    <>
      {/* Background audio */}
      <audio ref={audioRef} id="bg-music" loop preload="auto">
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* Curtain overlay for intro */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-700"
        style={{
          opacity: curtainOpen ? 0 : 1,
          pointerEvents: curtainOpen ? 'none' : 'all',
          background: 'radial-gradient(ellipse at center, #4a0010 0%, #1a0000 60%, #0a0000 100%)',
        }}
      >
        {/* Gold vertical strip */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-transparent via-yellow-500 to-transparent opacity-60" />

        <div
          className="relative z-10 text-center px-8 py-12 max-w-2xl"
          style={{
            border: '1px solid rgba(201,162,39,0.3)',
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(4px)',
          }}
        >
          <p
            className="mb-4"
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: '2rem',
              color: '#e8c96c',
            }}
          >
            You Are Invited
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 700,
              color: '#fff',
              marginBottom: '2rem',
            }}
          >
            Aarav & Diya
          </h1>
          <button
            onClick={handleOpen}
            style={{
              border: '1px solid rgba(201,162,39,0.5)',
              background: 'transparent',
              color: '#e8c96c',
              padding: '14px 40px',
              letterSpacing: '0.2em',
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              (e.target as HTMLElement).style.background = 'rgba(201,162,39,0.15)'
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.background = 'transparent'
            }}
          >
            OPEN INVITATION
          </button>
          <p
            style={{
              fontFamily: "'Great Vibes', cursive",
              color: 'rgba(255,255,255,0.4)',
              fontSize: '1rem',
              marginTop: '2rem',
            }}
          >
            Tap to begin the celebration
          </p>
        </div>
      </div>

      {/* Main invitation hero */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, #5a0015 0%, #2d0008 40%, #0f0000 100%)',
        }}
      >
        {/* Background floral texture overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23c9a227' stroke-width='0.5' opacity='0.5'%3E%3Ccircle cx='100' cy='100' r='80'/%3E%3Ccircle cx='100' cy='100' r='60'/%3E%3Ccircle cx='100' cy='100' r='40'/%3E%3Cpath d='M100 20 C120 60 180 80 160 100 C180 120 120 140 100 180 C80 140 20 120 40 100 C20 80 80 60 100 20Z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '300px 300px',
          }}
        />

        {/* Gold vertical lines */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-yellow-500/40 to-transparent" />

        {/* Sparkle dots */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-yellow-400"
            style={{
              left: `${10 + (i * 8) % 80}%`,
              top: `${15 + (i * 13) % 70}%`,
              opacity: 0.3 + (i % 3) * 0.2,
              animation: `sparkle ${2 + i * 0.5}s ${i * 0.3}s ease-in-out infinite`,
            }}
          />
        ))}

        <div className="relative z-10 text-center px-6">
          {/* Om symbol */}
          <div
            style={{
              fontSize: '3rem',
              color: '#40e0d0',
              marginBottom: '1rem',
              animation: 'float 4s ease-in-out infinite',
            }}
          >
            ॐ
          </div>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: '0.3em',
              color: '#c9a227',
              fontSize: '13px',
              marginBottom: '1.5rem',
            }}
          >
            TOGETHER WITH OUR FAMILIES
          </p>

          <h1
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(4rem, 10vw, 7rem)',
              color: '#e8c96c',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              textShadow: '0 0 60px rgba(201,162,39,0.4)',
            }}
          >
            Aarav & Diya
          </h1>

          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1rem, 2vw, 1.3rem)',
              color: 'rgba(255,255,255,0.85)',
              fontStyle: 'italic',
              marginBottom: '2.5rem',
            }}
          >
            Invite you to join us in the celebration of our love
          </p>

          <div className="gold-divider mb-6" />

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: '0.25em',
              color: '#e8e8e8',
              fontSize: '1.1rem',
              marginBottom: '0.5rem',
            }}
          >
            DECEMBER 12, 2026
          </p>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: '0.2em',
              color: '#c9a227',
              fontSize: '0.95rem',
            }}
          >
            LE MERIDIEN, COIMBATORE
          </p>
        </div>
      </section>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0.1; transform: scale(0.5); }
          50% { opacity: 0.8; transform: scale(1.5); }
        }
      `}</style>
    </>
  )
}
