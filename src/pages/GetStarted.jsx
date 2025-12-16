import React from 'react'

export default function GetStarted() {
  const steps = [
    {
      title: 'Install dependencies',
      code: 'npm install three @react-three/fiber @react-three/drei',
    },
    {
      title: 'Run development server',
      code: 'npm run dev',
    },
    {
      title: 'Open app and explore examples',
      code: 'http://localhost:3000',
    },
  ]

  return (
    <main
      style={{
        maxWidth: 960,
        margin: '0 auto',
        padding: '120px 20px 80px',
        color: '#e5e7eb',
      }}
    >
      {/* HEADER */}
      <header style={{ marginBottom: 48, textAlign: 'center' }}>
        <h1 style={{ fontSize: 42, marginBottom: 12, fontWeight: 600 }}>
          Get Started
        </h1>
        <p style={{ fontSize: 18, color: '#9ca3af', maxWidth: 640, margin: '0 auto' }}>
          Follow these quick steps to add Three.js scenes to your React app.
        </p>
      </header>

      {/* STEPS */}
      <section style={{ display: 'grid', gap: 32 }}>
        {steps.map((step, index) => (
          <div
            key={index}
            style={{
              padding: 24,
              borderRadius: 16,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.5)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'none'
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)'
            }}
          >
            <h2 style={{ fontSize: 24, marginBottom: 12 }}>
              Step {index + 1}: {step.title}
            </h2>
            <pre
              style={{
                background: '#0b0d12',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12,
                padding: 16,
                overflowX: 'auto',
                fontSize: 14,
                color: '#4f8cff',
              }}
            >
              <code>{step.code}</code>
            </pre>
          </div>
        ))}
      </section>

      {/* FOOTER NOTE */}
      <footer
        style={{
          marginTop: 72,
          textAlign: 'center',
          fontSize: 14,
          color: '#9ca3af',
        }}
      >
        Need help? Check the <a href="/docs" style={{ color: '#4f8cff', textDecoration: 'none' }}>Docs</a> or contact our team.
      </footer>
    </main>
  )
}
