import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThreeScene from './ThreeScene'

export default function Hero() {
  return (
    <header
      style={{
        position: 'relative',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* 3D BACKGROUND */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
      >
        <ThreeScene />
      </div>

      {/* OVERLAY */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          background:
            'radial-gradient(circle at center, rgba(10,12,18,0.35), rgba(10,12,18,0.85))',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* NAVBAR */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 32px',
            backdropFilter: 'blur(12px)',
            background: 'rgba(10,12,18,0.55)',
          }}
        >
          <Link
            to="/"
            style={{
              fontSize: 18,
              fontWeight: 600,
              textDecoration: 'none',
              color: '#fff',
            }}
          >
            🦁 Black Lion
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <NavLink
              to="/docs"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : '#cbd5f5',
                textDecoration: 'none',
                fontSize: 14,
              })}
            >
              Docs
            </NavLink>

            <NavLink
              to="/pricing"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : '#cbd5f5',
                textDecoration: 'none',
                fontSize: 14,
              })}
            >
              Pricing
            </NavLink>

            <NavLink
              to="/contact"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : '#cbd5f5',
                textDecoration: 'none',
                fontSize: 14,
              })}
            >
              Contact
            </NavLink>

            <Link
              to="/signin"
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                textDecoration: 'none',
                color: '#cbd5f5',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.04)',
                fontSize: 14,
              }}
            >
              Sign in
            </Link>

            <Link
              to="/get-started"
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                textDecoration: 'none',
                color: '#fff',
                background: '#4f8cff',
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              Get Started
            </Link>
          </div>
        </nav>

        {/* HERO CONTENT */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 24px',
          }}
        >
          <div
            style={{
              maxWidth: 720,
              textAlign: 'center',
              animation: 'heroFade 0.8s ease',
            }}
          >
            <h1
              style={{
                fontSize: 'clamp(40px, 6vw, 64px)',
                lineHeight: 1.05,
                marginBottom: 20,
                fontWeight: 600,
              }}
            >
              Build the future
              <br />
              in real-time 3D
            </h1>

            <p
              style={{
                fontSize: 18,
                color: '#cbd5f5',
                marginBottom: 32,
              }}
            >
              High-performance WebGL experiences powered by{' '}
              <strong>Three.js</strong> and <strong>React</strong>.
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 16,
              }}
            >
              <Link
                to="/get-started"
                style={{
                  padding: '12px 20px',
                  borderRadius: 10,
                  background: '#4f8cff',
                  color: '#fff',
                  textDecoration: 'none',
                  fontWeight: 500,
                }}
              >
                Get Started
              </Link>

              <Link
                to="/docs"
                style={{
                  padding: '12px 20px',
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  textDecoration: 'none',
                  background: 'rgba(255,255,255,0.05)',
                  fontWeight: 500,
                }}
              >
                Read Docs
              </Link>
            </div>

            <div
              style={{
                marginTop: 48,
                fontSize: 12,
                opacity: 0.5,
                animation: 'float 2s ease-in-out infinite',
              }}
            >
              ↓ Scroll
            </div>
          </div>
        </div>
      </div>

      {/* KEYFRAMES */}
      <style>
        {`
          @keyframes heroFade {
            from {
              opacity: 0;
              transform: translateY(12px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(6px); }
          }
        `}
      </style>
    </header>
  )
}
