import React from 'react'
import Hero from '../Hero'
import { Link } from 'react-router-dom'

export default function Home() {
  const features = [
    {
      title: 'Real-time 3D',
      desc: 'High-performance, GPU-accelerated visuals for the browser. Render complex scenes seamlessly with Three.js.',
    },
    {
      title: 'React-first',
      desc: 'Composable components that integrate into your React app quickly and cleanly. Build reusable 3D elements.',
    },
    {
      title: 'Production-ready',
      desc: 'Optimized builds, minimal footprint, and progressive enhancement for performance-critical applications.',
    },
  ]

  const workflow = [
    'Install the required dependencies with a single command.',
    'Add a Three.js scene using our prebuilt React components.',
    'Customize your scene with our flexible props and tools.',
    'Deploy your interactive 3D app anywhere on the web.',
  ]

  const benefits = [
    'Accelerate development with prebuilt 3D components.',
    'Deliver immersive experiences without sacrificing performance.',
    'Scale applications easily with modular and reusable code.',
    'Leverage WebGL and GPU acceleration seamlessly.',
  ]

  const testimonials = [
    {
      name: 'Alex Johnson',
      role: 'CTO, GameStudioX',
      text: 'TechName allowed us to ship complex interactive 3D visualizations in record time. The React integration is flawless!',
    },
    {
      name: 'Maria Lopez',
      role: 'Frontend Lead, EduTech',
      text: 'Our educational platform became visually stunning and interactive thanks to TechName. Our students love it!',
    },
  ]

  return (
    <div style={{ background: '#0a0c12', color: '#e5e7eb', fontFamily: 'sans-serif' }}>
      <Hero />

      <main style={{ padding: '80px 20px', maxWidth: 1200, margin: '0 auto' }}>
        {/* FEATURES */}
        <section style={{ marginBottom: 80 }}>
          <h2 style={{ fontSize: 36, marginBottom: 32, textAlign: 'center' }}>Why choose TechName</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
          }}>
            {features.map((f, idx) => (
              <div
                key={idx}
                style={{
                  padding: 24,
                  borderRadius: 16,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.4)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)'
                }}
              >
                <h3 style={{ fontSize: 22, marginBottom: 12 }}>{f.title}</h3>
                <p style={{ lineHeight: 1.6, color: '#cbd5e1' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section style={{ marginBottom: 80 }}>
          <h2 style={{ fontSize: 36, marginBottom: 32, textAlign: 'center' }}>How It Works</h2>
          <ol style={{ maxWidth: 700, margin: '0 auto', paddingLeft: 24, fontSize: 18, lineHeight: 1.8 }}>
            {workflow.map((step, idx) => (
              <li key={idx} style={{ marginBottom: 16 }}>{step}</li>
            ))}
          </ol>
        </section>

        {/* BENEFITS */}
        <section style={{ marginBottom: 80, background: 'rgba(79,140,255,0.05)', padding: '60px 24px', borderRadius: 16 }}>
          <h2 style={{ fontSize: 36, marginBottom: 32, textAlign: 'center' }}>Benefits</h2>
          <ul style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
            maxWidth: 1000,
            margin: '0 auto',
            listStyle: 'disc',
            paddingLeft: 24,
          }}>
            {benefits.map((b, idx) => (
              <li key={idx} style={{ fontSize: 18, lineHeight: 1.7 }}>{b}</li>
            ))}
          </ul>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ marginBottom: 80 }}>
          <h2 style={{ fontSize: 36, marginBottom: 32, textAlign: 'center' }}>What Our Users Say</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
          }}>
            {testimonials.map((t, idx) => (
              <div key={idx} style={{
                padding: 24,
                borderRadius: 16,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              }}>
                <p style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 16, fontStyle: 'italic' }}>"{t.text}"</p>
                <strong>{t.name}</strong>, <span style={{ color: '#9ca3af' }}>{t.role}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ marginBottom: 80, textAlign: 'center' }}>
          <h2 style={{ fontSize: 36, marginBottom: 16 }}>Ready to launch?</h2>
          <p style={{ fontSize: 18, marginBottom: 32, color: '#cbd5e1' }}>Start building immersive web apps today.</p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 16 }}>
            <Link
              to="/get-started"
              style={{
                padding: '12px 32px',
                borderRadius: 10,
                background: '#4f8cff',
                color: '#fff',
                fontWeight: 500,
                textDecoration: 'none',
                textAlign: 'center',
                minWidth: 140,
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(79,140,255,0.4)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              Get Started
            </Link>

            <Link
              to="/contact"
              style={{
                padding: '12px 32px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.05)',
                color: '#e5e7eb',
                fontWeight: 500,
                textDecoration: 'none',
                textAlign: 'center',
                minWidth: 140,
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(79,140,255,0.3)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              Contact Sales
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{
        padding: '32px 24px',
        textAlign: 'center',
        fontSize: 14,
        color: '#9ca3af',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        © {new Date().getFullYear()} TechName — Built with Three.js & React
      </footer>
    </div>
  )
}
