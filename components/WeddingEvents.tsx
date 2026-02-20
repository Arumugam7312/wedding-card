'use client'

import { useEffect, useRef } from 'react'

const events = [
  {
    name: 'The Engagement',
    date: 'Dec 10, 2026 | 7:00 PM',
    venue: 'Temple Tree Garden, Chennai ',
    type: 'RING CEREMONY',
    icon: '💍',
    quote: '"The beginning of forever."',
    side: 'right',
  },
  {
    name: 'Mehendi Ceremony',
    date: 'Dec 11, 2026 | 11:00 AM',
    venue: '2/78-House,Ganapathy, Coimbatore - 641006',
    type: 'HENNA & FOLK SONGS',
    icon: '🪷',
    quote: '"Color of love on hands."',
    side: 'left',
  },
  {
    name: 'Sangeet Night',
    date: 'Dec 11, 2026 | 8:00 PM',
    venue: 'Grand Ballroom, Coimbatore',
    type: 'DANCE & MUSIC',
    icon: '🎵',
    quote: '"Dance the night away!"',
    side: 'right',
  },
  {
    name: 'The Wedding',
    date: 'Dec 12, 2026 | 5:00 PM',
    venue: 'Le Meridien, Coimbatore',
    type: 'PHERAS & RECEPTION',
    icon: '🕊️',
    quote: '"The Royal Union."',
    side: 'left',
    highlight: true,
  },
]

export default function WeddingEvents() {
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
    <section
      ref={ref}
      className="relative py-24 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0f0000 0%, #1a0003 50%, #0f0000 100%)' }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 5 L45 35 L75 40 L45 45 L40 75 L35 45 L5 40 L35 35 Z' fill='none' stroke='%23c9a227' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        <div className="section-reveal text-center mb-16">
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#c9a227', marginBottom: '0.75rem' }}>
            Wedding Events
          </h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem', letterSpacing: '0.05em' }}>
            A celebration of love and tradition
          </p>
          <div className="gold-divider mt-6" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 hidden md:block"
            style={{ width: '2px', background: 'linear-gradient(180deg, #c9a227 0%, rgba(201,162,39,0.2) 100%)' }}
          />

          <div className="space-y-12">
            {events.map((event, i) => (
              <div key={i} className={`section-reveal flex flex-col md:flex-row items-center gap-8 ${event.side === 'left' ? 'md:flex-row-reverse' : ''}`}>
                {/* Event info */}
                <div className={`flex-1 ${event.side === 'right' ? 'md:text-right' : 'md:text-left'}`}>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.7rem',
                    color: event.highlight ? '#fff' : '#c9a227',
                    marginBottom: '0.5rem',
                    fontWeight: event.highlight ? 700 : 400,
                  }}>
                    {event.name}
                  </h3>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: '#fff', marginBottom: '0.25rem' }}>{event.date}</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>{event.venue}</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.8rem', letterSpacing: '0.2em', color: '#c9a227' }}>{event.type}</p>
                </div>

                {/* Center dot */}
                <div
                  className="hidden md:flex w-12 h-12 rounded-full items-center justify-center flex-shrink-0 relative z-10 text-xl"
                  style={{
                    background: event.highlight ? '#c9a227' : 'rgba(201,162,39,0.2)',
                    border: `2px solid ${event.highlight ? '#e8c96c' : '#c9a227'}`,
                    boxShadow: event.highlight ? '0 0 30px rgba(201,162,39,0.6)' : 'none',
                  }}
                >
                  {event.icon}
                </div>

                {/* Quote card */}
                <div
                  className="flex-1 event-card"
                  style={{
                    background: event.highlight ? '#c9a227' : 'rgba(201,162,39,0.08)',
                    border: `1px solid ${event.highlight ? '#e8c96c' : 'rgba(201,162,39,0.25)'}`,
                    borderRadius: '8px',
                    padding: '24px',
                  }}
                >
                  <div className="text-3xl mb-3">{event.icon}</div>
                  <p style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: 'italic',
                    color: event.highlight ? '#3d0000' : '#c9a227',
                    fontSize: '1rem',
                  }}>
                    {event.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
