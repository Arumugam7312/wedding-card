'use client'

import { useEffect, useRef } from 'react'

export default function BlessingsVenue() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.section-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative py-20 px-6" style={{ background: '#fffdf4' }}>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Blessings */}
        <div className="section-reveal">
          <div
            className="p-8 relative"
            style={{
              border: '1px solid rgba(201,162,39,0.35)',
              background: 'rgba(201,162,39,0.03)',
            }}
          >
            {/* Crown top center */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-3xl">👑</div>

            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.8rem',
                color: '#3d2000',
                textAlign: 'center',
                marginBottom: '2rem',
                marginTop: '0.5rem',
              }}
            >
              Blessings From
            </h3>

            <div className="space-y-6">
              <div className="text-center">
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.75rem', letterSpacing: '0.25em', color: '#c9a227', marginBottom: '0.5rem' }}>
                  GROOM'S PARENTS
                </p>
                <p style={{ fontFamily: "'Playfair Display', serif", color: '#3d2000', fontSize: '1.1rem' }}>
                  Mr. Rajesh & Mrs. Sunita Sharma
                </p>
              </div>

              <div className="gold-divider" />

              <div className="text-center">
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.75rem', letterSpacing: '0.25em', color: '#c9a227', marginBottom: '0.5rem' }}>
                  BRIDE'S PARENTS
                </p>
                <p style={{ fontFamily: "'Playfair Display', serif", color: '#3d2000', fontSize: '1.1rem' }}>
                  Mr. Vikram & Mrs. Anjali Mehta
                </p>
              </div>

              <div className="text-center">
                <p style={{ fontFamily: "'Great Vibes', cursive", fontSize: '1.5rem', color: '#c9a227' }}>
                  And Grandparents
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Venue */}
        <div className="section-reveal">
          <div style={{ border: '1px solid rgba(201,162,39,0.3)', background: '#fff', borderRadius: '8px', overflow: 'hidden' }}>
            <div
              className="p-4 text-center"
              style={{ borderBottom: '1px solid rgba(201,162,39,0.2)' }}
            >
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#3d2000' }}>The Royal Venue</h3>
            </div>

            {/* Map placeholder */}
            <div
              className="relative"
              style={{ height: '240px', background: 'linear-gradient(135deg, #e8f4f8, #d4e8f0)' }}
            >
              {/* Stylized map visualization */}
              <svg width="100%" height="100%" viewBox="0 0 600 240">
                {/* Water - lake */}
                <ellipse cx="300" cy="120" rx="180" ry="90" fill="#7cc8e0" opacity="0.7" />
                <ellipse cx="300" cy="120" rx="160" ry="75" fill="#8cd4e8" opacity="0.6" />
                
                {/* Roads */}
                <path d="M0 100 L600 100" stroke="#ccc" strokeWidth="3" />
                <path d="M0 150 L600 150" stroke="#ccc" strokeWidth="2" />
                <path d="M200 0 L200 240" stroke="#ccc" strokeWidth="2" />
                <path d="M400 0 L400 240" stroke="#ccc" strokeWidth="2" />
                
                {/* Venue marker */}
                <circle cx="300" cy="100" r="10" fill="#c9a227" />
                <path d="M300 90 L300 70" stroke="#c9a227" strokeWidth="2" />
                <path d="M300 70 C290 60 280 65 280 75 C280 90 300 100 300 100 C300 100 320 90 320 75 C320 65 310 60 300 70Z" fill="#c9a227" />
                
                {/* Labels */}
                <text x="310" y="65" fill="#3d2000" fontSize="10" fontFamily="serif">Jagmandir</text>
                <text x="310" y="77" fill="#3d2000" fontSize="10" fontFamily="serif">Island Palace</text>
                <text x="120" y="95" fill="#555" fontSize="9">City Palace</text>
                <text x="400" y="95" fill="#555" fontSize="9">Surajpole</text>
                <text x="200" y="200" fill="#555" fontSize="9">Pichola Lake, Udaipur</text>
              </svg>

              {/* Pin marker overlay */}
              <div
                className="absolute"
                style={{ top: '30%', left: '50%', transform: 'translate(-50%, -50%)' }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  background: '#c9a227',
                  borderRadius: '50% 50% 50% 0',
                  transform: 'rotate(-45deg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                }}>
                  <div style={{ transform: 'rotate(45deg)', fontSize: '14px' }}>📍</div>
                </div>
              </div>
            </div>

            <div className="p-5 text-center" style={{ background: '#fafafa' }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#3d2000', marginBottom: '1rem' }}>
                Le Meridien, Coimbatore
              </p>
              <a
                href="https://maps.app.goo.gl/rRqz4KxaXh7RzQ8E6?g_st=i"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#3d0000',
                  color: '#c9a227',
                  padding: '12px 28px',
                  borderRadius: '4px',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '0.85rem',
                  letterSpacing: '0.15em',
                  textDecoration: 'none',
                  fontWeight: 600,
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#5a0010')}
                onMouseLeave={e => (e.currentTarget.style.background = '#3d0000')}
              >
                ✈ GET DIRECTIONS
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
