'use client'

import { useEffect, useRef } from 'react'

export default function OurStory() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )

    const el = ref.current
    if (el) {
      el.querySelectorAll('.section-reveal').forEach(el => observer.observe(el))
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="relative py-24 px-6"
      style={{ background: '#fffdf4' }}
    >
      {/* Light background floral hint */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='50' cy='50' r='40' fill='none' stroke='%23c9a227' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="relative max-w-5xl mx-auto text-center">
        <div className="section-reveal">
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: '#3d2000',
              marginBottom: '1rem',
            }}
          >
            Our Story
          </h2>
          <div className="gold-divider mb-16" />
        </div>

        <div className="section-reveal flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
          {/* Groom */}
          <div className="flex flex-col items-center max-w-xs">
            <div
              className="w-52 h-52 rounded-full overflow-hidden mb-6 relative"
              style={{
                border: '3px solid #c9a227',
                boxShadow: '0 0 0 6px rgba(201,162,39,0.15)',
              }}
            >
              {/* Jack's photo */}
              <img
                src="/jack.png"
                alt="Aarav"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', filter: 'grayscale(20%)' }}
              />
            </div>
            <p
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: '2rem',
                color: '#3d2000',
                marginBottom: '0.75rem',
              }}
            >
              Aarav
            </p>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                color: '#7a5a00',
                fontSize: '0.95rem',
                lineHeight: 1.7,
              }}
            >
              "The moment I saw her, I knew my search was over."
            </p>
          </div>

          {/* Heart */}
          <div
            style={{
              fontSize: '3rem',
              color: '#c9a227',
              animation: 'heartbeat 1.5s ease-in-out infinite',
            }}
          >
            ♥
          </div>

          {/* Bride */}
          <div className="flex flex-col items-center max-w-xs">
            <div
              className="w-52 h-52 rounded-full overflow-hidden mb-6"
              style={{
                border: '3px solid #c9a227',
                boxShadow: '0 0 0 6px rgba(201,162,39,0.15)',
              }}
            >
              {/* Rose's photo */}
              <img
                src="/rose.jpg"
                alt="Diya"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', filter: 'grayscale(15%)' }}
              />
            </div>
            <p
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: '2rem',
                color: '#3d2000',
                marginBottom: '0.75rem',
              }}
            >
              Diya
            </p>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                color: '#7a5a00',
                fontSize: '0.95rem',
                lineHeight: 1.7,
              }}
            >
              "In him, I found my love, my best friend, and my home."
            </p>
          </div>
        </div>

        {/* Love story timeline */}
        <div className="section-reveal mt-20">
          <div className="gold-divider mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { year: '2020', title: 'First Meeting', desc: 'A chance encounter at a mutual friend\'s gathering in Mumbai changed everything.' },
              { year: '2023', title: 'The Proposal', desc: 'On a moonlit evening by Pichola Lake, Aarav asked the most important question of his life.' },
              { year: '2026', title: 'Forever Begins', desc: 'Surrounded by family and love, they begin the greatest journey of their lives.' },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center p-6"
                style={{
                  border: '1px solid rgba(201,162,39,0.25)',
                  background: 'rgba(201,162,39,0.04)',
                  borderRadius: '8px',
                }}
              >
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#c9a227', marginBottom: '0.5rem' }}>{item.year}</p>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#3d2000', marginBottom: '0.75rem', fontWeight: 600 }}>{item.title}</p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", color: '#6b4a00', fontSize: '1rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          15% { transform: scale(1.2); }
          30% { transform: scale(1); }
          45% { transform: scale(1.1); }
        }
      `}</style>
    </section>
  )
}
