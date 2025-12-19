import React, { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'

export default function SignIn() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login') // login | signup | reset
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const validate = () => {
    const e = {}
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = 'Valid email required'
    if (mode !== 'reset' && !form.password) e.password = 'Password required'
    if (mode === 'signup' && !form.name.trim()) e.name = 'Name required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async e => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setMessage('')
    setErrors({})

    try {
      // 🔐 PASSWORD RESET
      if (mode === 'reset') {
        const { error } = await supabase.auth.resetPasswordForEmail(
          form.email,
          { redirectTo: window.location.origin + '/reset-password' }
        )
        if (error) throw error
        setMessage('Password reset email sent.')
        return
      }

      // 🔑 LOGIN
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        })
        if (error) throw error
        navigate('/welcome')
        return
      }

      // ✨ SIGNUP
      const { data, error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
      })
      if (error) throw error

      // 🧾 SAVE PROFILE WITH ROLE
      await supabase.from('profiles').insert({
        id: data.user.id,
        name: form.name,
        email: form.email,
        role: 'user', // default role
      })

      // Auto-login after signup
      await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      })

      navigate('/welcome')
    } catch (err) {
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = error => ({
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    border: error ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.15)',
    background: 'rgba(11,13,18,0.95)',
    color: '#fff',
    outline: 'none',
  })

  return (
    <main
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#0a0c12',
        color: '#e5e7eb',
        padding: 24,
      }}
    >
      <div style={{ width: '100%', maxWidth: 400, padding: 32, borderRadius: 16, background: 'rgba(255,255,255,0.02)' }}>
        <h1 style={{ textAlign: 'center', marginBottom: 8 }}>
          {mode === 'login' && 'Sign In'}
          {mode === 'signup' && 'Create Account'}
          {mode === 'reset' && 'Reset Password'}
        </h1>
        <p style={{ fontSize: 14, color: '#9ca3af', marginBottom: 24, textAlign: 'center' }}>
          {mode === 'login'
            ? 'Access your projects and manage your 3D experiences'
            : mode === 'reset'
            ? 'Enter your email to reset your password'
            : 'Create an account to get started'}
        </p>
        <form onSubmit={submit}>
          {mode === 'signup' && (
            <div style={{ marginBottom: 18 }}>
              <label>Name</label>
              <input
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                style={inputStyle(errors.name)}
              />
            </div>
          )}

          <div style={{ marginBottom: 18 }}>
            <label>Email</label>
            <input
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={inputStyle(errors.email)}
            />
          </div>

          {mode !== 'reset' && (
            <div style={{ marginBottom: 24 }}>
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                style={inputStyle(errors.password)}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: 12,
              borderRadius: 10,
              background: '#4f8cff',
              border: 'none',
              color: '#fff',
            }}
          >
            {loading ? 'Please wait...' : 'Continue'}
          </button>
        </form>

        {message && <p style={{ marginTop: 16, textAlign: 'center' }}>{message}</p>}

        <div style={{ marginTop: 24, textAlign: 'center', fontSize: 14 }}>
          {mode === 'login' && (
            <>
              <span onClick={() => setMode('signup')} style={{ color: '#4f8cff', cursor: 'pointer' }}>
                Create account
              </span>{' '}
              ·{' '}
              <span onClick={() => setMode('reset')} style={{ color: '#4f8cff', cursor: 'pointer' }}>
                Forgot password?
              </span>
            </>
          )}
          {mode !== 'login' && (
            <span onClick={() => setMode('login')} style={{ color: '#4f8cff', cursor: 'pointer' }}>
              Back to sign in
            </span>
          )}
        </div>
      </div>
    </main>
  )
}
