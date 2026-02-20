export default function Footer() {
  return (
    <footer
      className="py-12 px-6 text-center"
      style={{ background: '#000', borderTop: '1px solid rgba(201,162,39,0.15)' }}
    >
      <p
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: '2.5rem',
          color: '#c9a227',
          marginBottom: '0.75rem',
        }}
      >
        Aarav & Diya
      </p>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: '0.2em',
          color: 'rgba(255,255,255,0.35)',
          fontSize: '0.85rem',
          marginBottom: '0.5rem',
        }}
      >
        #AARAVDIYAWEDDING
      </p>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: 'rgba(255,255,255,0.25)',
          fontSize: '0.85rem',
        }}
      >
        Designed with ♥ for the special day
      </p>
    </footer>
  )
}
