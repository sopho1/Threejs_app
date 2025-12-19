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
      {/* FOOTER */}
      <footer style={{
        padding: '32px 24px',
        textAlign: 'center',
        fontSize: 14,
        color: '#9ca3af',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        © {new Date().getFullYear()} Black Lion — Built with Three.js & React
      </footer>
    </div>
  )
}
