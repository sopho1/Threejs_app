import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function submit(e) {
    e.preventDefault()
    if (!validate()) return
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  const inputStyle = error => ({
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    border: error
      ? '1px solid #ff6b6b'
      : '1px solid rgba(255,255,255,0.2)',
    background: '#0b0d12',
    color: '#fff',
    outline: 'none',
    transition: 'border 0.25s, box-shadow 0.25s',
  })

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
      <header style={{ marginBottom: 56 }}>
        <h1 style={{ fontSize: 42, marginBottom: 12 }}>
          Contact Sales
        </h1>
        <p style={{ fontSize: 18, color: '#9ca3af', maxWidth: 620 }}>
          Let’s talk about pricing, enterprise plans, or custom integrations.
        </p>
      </header>

      {/* GRID */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 48,
          alignItems: 'start',
        }}
      >
        {/* INFO */}
        <div>
          <h3 style={{ fontSize: 20, marginBottom: 12 }}>
            Build with confidence
          </h3>
          <p style={{ lineHeight: 1.7, marginBottom: 24 }}>
            Our team helps teams ship beautiful, high-performance 3D experiences.
          </p>

          <div
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 14,
              padding: 20,
            }}
          >
            <strong>Email</strong>
            <p style={{ marginTop: 6 }}>
              <a
                href="mailto:sales@techname.example"
                style={{ color: '#4f8cff', textDecoration: 'none' }}
              >
                sales@techname.example
              </a>
            </p>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={submit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 18,
            padding: 32,
            animation: 'fadeUp 0.6s ease',
          }}
        >
          {/* NAME */}
          <div style={{ marginBottom: 18, width: '100%' }}>
            <label>Name</label>
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              style={inputStyle(errors.name)}
              placeholder="Your name"
            />
            {errors.name && (
              <div style={{ color: '#ff6b6b', fontSize: 12 }}>
                {errors.name}
              </div>
            )}
          </div>

          {/* EMAIL */}
          <div style={{ marginBottom: 18, width: '100%' }}>
            <label>Email</label>
            <input
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={inputStyle(errors.email)}
              placeholder="you@company.com"
            />
            {errors.email && (
              <div style={{ color: '#ff6b6b', fontSize: 12 }}>
                {errors.email}
              </div>
            )}
          </div>

          {/* MESSAGE */}
          <div style={{ marginBottom: 24, width: '100%' }}>
            <label>Message</label>
            <textarea
              rows={4}
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              style={inputStyle(errors.message)}
              placeholder="Tell us about your project"
            />
            {errors.message && (
              <div style={{ color: '#ff6b6b', fontSize: 12 }}>
                {errors.message}
              </div>
            )}
          </div>

          {/* BUTTON */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <button
              type="submit"
              style={{
                padding: '12px 32px',
                borderRadius: 999,
                border: 'none',
                background: '#4f8cff',
                color: '#fff',
                fontSize: 15,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow =
                  '0 10px 30px rgba(79,140,255,0.4)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              Send Message
            </button>
          </div>

          {sent && (
            <div
              style={{
                marginTop: 20,
                textAlign: 'center',
                color: '#4ade80',
                animation: 'fadeIn 0.4s ease',
              }}
            >
              Message sent successfully!
            </div>
          )}
        </form>
      </section>

      {/* KEYFRAMES */}
      <style>
        {`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: none; }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
    </main>
  )
}
