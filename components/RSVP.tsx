'use client'

import { useState } from 'react'

export default function RSVP() {
  const [form, setForm] = useState({
    name: '',
    guests: '1',
    attending: 'yes',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!form.name) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section
        className="py-24 px-6 text-center"
        style={{ background: 'linear-gradient(180deg, #1a0003 0%, #0a0000 100%)' }}
      >
        <div className="max-w-md mx-auto">
          <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✨</div>
          <h3 style={{ fontFamily: "'Great Vibes', cursive", fontSize: '2.5rem', color: '#e8c96c', marginBottom: '1rem' }}>
            {form.attending === 'yes' ? 'We\'ll See You There!' : 'We\'ll Miss You!'}
          </h3>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            {form.attending === 'yes'
              ? `Thank you, ${form.name}! We're so excited to celebrate with you. See you on December 12th in Udaipur!`
              : `Thank you, ${form.name}. We completely understand and will miss having you there. You'll be in our hearts on this special day.`}
          </p>
          <div className="gold-divider mt-8" />
        </div>
      </section>
    )
  }

  return (
    <section
      className="relative py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #0f0000 0%, #1a0003 50%, #0a0000 100%)' }}
    >
      <div className="max-w-lg mx-auto">
        <div
          className="p-10 rounded-sm relative"
          style={{
            background: 'rgba(61,0,0,0.6)',
            border: '1px solid rgba(201,162,39,0.25)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Envelope icon */}
          <div className="text-center mb-6">
            <div style={{ fontSize: '2.5rem', color: '#c9a227' }}>✉</div>
          </div>

          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '2rem',
              color: '#fff',
              textAlign: 'center',
              marginBottom: '0.5rem',
              letterSpacing: '0.1em',
            }}
          >
            RSVP
          </h2>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.55)',
              textAlign: 'center',
              marginBottom: '2rem',
              fontSize: '1rem',
            }}
          >
            Please confirm your presence by November 1st
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.75rem', letterSpacing: '0.2em', color: '#c9a227', display: 'block', marginBottom: '0.5rem' }}>
                FULL NAME
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.75rem', letterSpacing: '0.2em', color: '#c9a227', display: 'block', marginBottom: '0.5rem' }}>
                NUMBER OF GUESTS
              </label>
              <select value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}>
                {[1,2,3,4,5].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.75rem', letterSpacing: '0.2em', color: '#c9a227', display: 'block', marginBottom: '0.75rem' }}>
                ATTENDING?
              </label>
              <div style={{ display: 'flex', gap: '2rem' }}>
                {[{ value: 'yes', label: 'Joyfully Accepts' }, { value: 'no', label: 'Regretfully Declines' }].map(option => (
                  <label key={option.value} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="attending"
                      value={option.value}
                      checked={form.attending === option.value}
                      onChange={() => setForm({ ...form, attending: option.value })}
                      style={{ width: 'auto', accentColor: '#c9a227' }}
                    />
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(255,255,255,0.8)', fontSize: '1rem' }}>
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.75rem', letterSpacing: '0.2em', color: '#c9a227', display: 'block', marginBottom: '0.5rem' }}>
                MESSAGE (OPTIONAL)
              </label>
              <textarea
                placeholder="Leave a message for the couple..."
                rows={3}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(201,162,39,0.4)',
                  color: '#fff',
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '4px',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '16px',
                  outline: 'none',
                  resize: 'vertical',
                }}
              />
            </div>

            <button
              onClick={handleSubmit}
              style={{
                background: '#c9a227',
                color: '#3d0000',
                border: 'none',
                padding: '16px',
                width: '100%',
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '0.85rem',
                letterSpacing: '0.2em',
                fontWeight: 700,
                cursor: 'pointer',
                borderRadius: '4px',
                transition: 'all 0.3s',
                marginTop: '0.5rem',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#e8c96c')}
              onMouseLeave={e => (e.currentTarget.style.background = '#c9a227')}
            >
              SEND CONFIRMATION
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
