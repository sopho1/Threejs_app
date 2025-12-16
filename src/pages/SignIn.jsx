import React, { useState } from 'react'

export default function SignIn() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [signedIn, setSignedIn] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = 'Valid email required'
    if (!form.password) e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = e => {
    e.preventDefault()
    if (!validate()) return
    setSignedIn(true)
    setForm({ email: '', password: '' })
  }

  const inputStyle = error => ({
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    border: error ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.15)',
    background: 'rgba(11,13,18,0.95)',
    color: '#fff',
    outline: 'none',
    transition: 'border 0.25s, box-shadow 0.25s',
  })

  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: 24,
        background: '#0a0c12',
        color: '#e5e7eb',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 400,
          padding: 32,
          borderRadius: 16,
          background: 'rgba(255,255,255,0.02)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <h1 style={{ fontSize: 32, marginBottom: 8, textAlign: 'center' }}>
          Sign In
        </h1>
        <p style={{ fontSize: 14, color: '#9ca3af', marginBottom: 24, textAlign: 'center' }}>
          Access your projects and manage your 3D experiences
        </p>

        <form onSubmit={submit}>
          {/* EMAIL */}
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={inputStyle(errors.email)}
              placeholder="you@example.com"
            />
            {errors.email && (
              <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                {errors.email}
              </div>
            )}
          </div>

          {/* PASSWORD */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', marginBottom: 6 }}>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={inputStyle(errors.password)}
              placeholder="********"
            />
            {errors.password && (
              <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                {errors.password}
              </div>
            )}
          </div>

          {/* BUTTON */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px 0',
                borderRadius: 10,
                border: 'none',
                background: '#4f8cff',
                color: '#fff',
                fontSize: 16,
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
              Sign In
            </button>
          </div>

          {signedIn && (
            <div
              style={{
                marginTop: 20,
                textAlign: 'center',
                color: '#4ade80',
                animation: 'fadeIn 0.4s ease',
              }}
            >
              Successfully signed in!
            </div>
          )}
        </form>
      </div>

      {/* KEYFRAMES */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
    </main>
  )
}
