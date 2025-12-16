import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState('Pro')

  const plans = [
    {
      name: 'Free',
      price: '$0',
      desc: 'For experimentation and learning',
      features: [
        'Local development',
        'Basic examples',
        'Community support',
      ],
      cta: 'Get Started',
      link: '/get-started',
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/month',
      desc: 'For production-ready applications',
      features: [
        'Commercial usage',
        'Advanced examples',
        'Priority support',
        'Performance optimizations',
      ],
      cta: 'Start Pro',
      link: '/get-started',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      desc: 'For teams at scale',
      features: [
        'Custom integrations',
        'Dedicated support',
        'Security & compliance',
        'SLA guarantees',
      ],
      cta: 'Contact Sales',
      link: '/contact',
    },
  ]

  return (
    <main
      style={{
        maxWidth: 1100,
        margin: '0 auto',
        padding: '120px 24px 80px',
        color: '#e5e7eb',
      }}
    >
      {/* HEADER */}
      <header style={{ textAlign: 'center', marginBottom: 64 }}>
        <h1 style={{ fontSize: 42, marginBottom: 12, fontWeight: 600 }}>
          Pricing
        </h1>
        <p style={{ fontSize: 18, color: '#9ca3af', maxWidth: 640, margin: '0 auto' }}>
          Flexible plans that scale from prototype to production.
        </p>
      </header>

      {/* PRICING GRID */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 24,
        }}
      >
        {plans.map(plan => {
          const isSelected = selectedPlan === plan.name

          return (
            <div
              key={plan.name}
              onClick={() => setSelectedPlan(plan.name)}
              style={{
                cursor: 'pointer',
                padding: 32,
                borderRadius: 16,
                background: isSelected
                  ? 'linear-gradient(180deg, rgba(79,140,255,0.25), rgba(79,140,255,0.05))'
                  : 'rgba(255,255,255,0.04)',
                border: isSelected
                  ? '1px solid rgba(79,140,255,0.6)'
                  : '1px solid rgba(255,255,255,0.1)',
                boxShadow: isSelected
                  ? '0 0 0 1px rgba(79,140,255,0.4), 0 10px 30px rgba(0,0,0,0.4)'
                  : 'none',
                transition: 'all 0.25s ease',
              }}
            >
              {/* BADGE */}
              {isSelected && (
                <div
                  style={{
                    display: 'inline-block',
                    marginBottom: 12,
                    padding: '4px 10px',
                    fontSize: 12,
                    borderRadius: 999,
                    background: '#4f8cff',
                    color: '#fff',
                  }}
                >
                  Selected
                </div>
              )}

              <h3 style={{ fontSize: 20, marginBottom: 8 }}>{plan.name}</h3>
              <p style={{ color: '#9ca3af', marginBottom: 20 }}>{plan.desc}</p>

              <div style={{ marginBottom: 24 }}>
                <span style={{ fontSize: 32, fontWeight: 600 }}>
                  {plan.price}
                </span>
                <span style={{ color: '#9ca3af' }}>
                  {plan.period || ''}
                </span>
              </div>

              <ul style={{ paddingLeft: 18, marginBottom: 32 }}>
                {plan.features.map(feature => (
                  <li key={feature} style={{ marginBottom: 8 }}>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA — CENTERED & CONSISTENT */}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Link
                  to={plan.link}
                  onClick={e => e.stopPropagation()}
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    padding: '12px 16px',
                    borderRadius: 10,
                    textDecoration: 'none',
                    fontWeight: 500,
                    color: isSelected ? '#fff' : '#e5e7eb',
                    background: isSelected
                      ? '#4f8cff'
                      : 'rgba(255,255,255,0.08)',
                    border: isSelected
                      ? 'none'
                      : '1px solid rgba(255,255,255,0.15)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          )
        })}
      </section>

      {/* FOOTER */}
      <footer
        style={{
          marginTop: 72,
          textAlign: 'center',
          fontSize: 14,
          color: '#9ca3af',
        }}
      >
        Need something custom?{' '}
        <Link to="/contact" style={{ color: '#4f8cff', textDecoration: 'none' }}>
          Contact us
        </Link>{' '}
        and we’ll tailor a plan for your team.
      </footer>
    </main>
  )
}
