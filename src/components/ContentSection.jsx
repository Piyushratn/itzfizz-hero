// ContentSection.jsx
// This file contains ONLY the bottom content section
// The part that says "Driven by Excellence"

export default function ContentSection() {
  return (
    <section
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6rem 3rem',
        background: 'var(--bg)',
      }}
    >
      {/* Small badge */}
      <div
        style={{
          fontFamily: "'Space Mono',monospace",
          fontSize: '0.65rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
          border: '1px solid rgba(232,255,71,0.3)',
          padding: '0.4rem 1rem',
          marginBottom: '2rem',
        }}
      >
        Premium Automotive Experience
      </div>

      {/* Big heading */}
      <h2
        style={{
          fontFamily: "'Bebas Neue',sans-serif",
          fontSize: 'clamp(3rem, 8vw, 8rem)',
          letterSpacing: '0.1em',
          textAlign: 'center',
          lineHeight: 0.95,
          marginBottom: '1.5rem',
          color: 'var(--text)',
        }}
      >
        Driven by{' '}
        <span style={{ color: 'var(--accent)' }}>Excellence</span>
      </h2>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Syne',sans-serif",
          fontSize: '1.05rem',
          color: 'var(--muted)',
          maxWidth: '520px',
          textAlign: 'center',
          lineHeight: 1.7,
          marginBottom: '3rem',
        }}
      >
        ITZFIZZ redefines premium automotive services — blending
        cutting-edge technology with uncompromising design to
        deliver an experience worth remembering.
      </p>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          style={{
            fontFamily: "'Space Mono',monospace",
            fontSize: '0.72rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            padding: '1rem 2.5rem',
            background: 'var(--accent)',
            color: 'var(--bg)',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 700,
          }}
        >
          Explore Now
        </button>

        <button
          style={{
            fontFamily: "'Space Mono',monospace",
            fontSize: '0.72rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            padding: '1rem 2.5rem',
            background: 'transparent',
            color: 'var(--text)',
            border: '1px solid var(--muted)',
            cursor: 'pointer',
          }}
        >
          Learn More
        </button>
      </div>
    </section>
  )
}
