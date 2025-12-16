import React from 'react'

export default function Docs() {
  return (
    <main
      style={{
        maxWidth: 960,
        margin: '0 auto',
        padding: '120px 24px 80px',
        color: '#e5e7eb',
      }}
    >
      {/* HEADER */}
      <header style={{ marginBottom: 48 }}>
        <h1
          style={{
            fontSize: 42,
            marginBottom: 12,
            fontWeight: 600,
          }}
        >
          Documentation
        </h1>
        <p
          style={{
            fontSize: 18,
            color: '#9ca3af',
            maxWidth: 640,
          }}
        >
          Everything you need to build immersive, high-performance 3D
          experiences with our platform.
        </p>
      </header>

      {/* SECTION */}
      <section style={{ marginBottom: 56 }}>
        <h2
          style={{
            fontSize: 28,
            marginBottom: 12,
            fontWeight: 500,
          }}
        >
          Getting Started
        </h2>
        <p style={{ lineHeight: 1.7, marginBottom: 16 }}>
          Our tools are designed to help you move from idea to production
          quickly. Whether you are building a marketing site or a complex data
          visualization, you can get started in minutes.
        </p>

        <div
          style={{
            background: 'rgba(79,140,255,0.08)',
            border: '1px solid rgba(79,140,255,0.25)',
            borderRadius: 12,
            padding: 20,
            marginTop: 24,
          }}
        >
          <strong>Quick Tip</strong>
          <p style={{ marginTop: 8, marginBottom: 0 }}>
            We recommend starting with the{' '}
            <span style={{ color: '#4f8cff' }}>Quickstart Guide</span> to
            understand the core concepts.
          </p>
        </div>
      </section>

      {/* SECTION */}
      <section style={{ marginBottom: 56 }}>
        <h2
          style={{
            fontSize: 28,
            marginBottom: 12,
            fontWeight: 500,
          }}
        >
          Installation
        </h2>

        <p style={{ lineHeight: 1.7, marginBottom: 16 }}>
          Install the core packages using your preferred package manager.
        </p>

        <pre
          style={{
            background: '#0b0d12',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 12,
            padding: 20,
            overflowX: 'auto',
            fontSize: 14,
          }}
        >
          <code>
{`npm install three react-three-fiber @react-three/drei`}
          </code>
        </pre>
      </section>

      {/* SECTION */}
      <section style={{ marginBottom: 56 }}>
        <h2
          style={{
            fontSize: 28,
            marginBottom: 12,
            fontWeight: 500,
          }}
        >
          Examples
        </h2>
        <p style={{ lineHeight: 1.7 }}>
          We provide a growing collection of examples including interactive
          globes, product visualizations, and real-time dashboards.
        </p>
        <p style={{ marginTop: 8, color: '#9ca3af' }}>
          More examples coming soon.
        </p>
      </section>

      {/* FOOTER NOTE */}
      <footer
        style={{
          marginTop: 80,
          paddingTop: 32,
          borderTop: '1px solid rgba(255,255,255,0.1)',
          color: '#9ca3af',
          fontSize: 14,
        }}
      >
        Have questions? Reach out via the Contact page or explore the API
        reference.
      </footer>
    </main>
  )
}
