import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const TAGLINES = [
  'Computer Engineering Student',
  'Open Source Enthusiast',
  'Linux Advocate',
  'Software Developer',
  'Linus Torvalds fan',
]

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLSpanElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<HTMLDivElement>(null)
  const [taglineIndex, setTaglineIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Typewriter effect
  useEffect(() => {
    const current = TAGLINES[taglineIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && displayText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setTaglineIndex((i) => (i + 1) % TAGLINES.length)
    } else {
      const delta = isDeleting ? 50 : 80
      timeout = setTimeout(() => {
        setDisplayText(isDeleting ? current.slice(0, displayText.length - 1) : current.slice(0, displayText.length + 1))
      }, delta)
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, taglineIndex])

  // GSAP entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })
      tl.fromTo(nameRef.current, { opacity: 0, y: 60, skewY: 4 }, { opacity: 1, y: 0, skewY: 0, duration: 1, ease: 'power4.out' })
        .fromTo('.hero-sub', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.4')
        .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
        .fromTo('.scroll-indicator', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.2')
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Generate particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
    color: i % 3 === 0 ? '#6c63ff' : i % 3 === 1 ? '#00b4d8' : '#f4a261',
  }))

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden dot-grid"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-indigo/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-cyan/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-accent-amber/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }} />
      </div>

      {/* Floating particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full opacity-40"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animation: `float ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="hero-sub inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#6c63ff44] bg-[#6c63ff11] text-accent-indigo text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-accent-indigo animate-pulse" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1
          ref={nameRef}
          className="font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl mb-6 leading-none tracking-tight gradient-text"
          style={{ opacity: 0 }}
        >
          KRISH
          <br />
          MAURYA
        </h1>

        {/* Typewriter tagline */}
        <div className="hero-sub text-xl sm:text-2xl md:text-3xl text-text-muted font-light mb-4 h-10 flex items-center justify-center gap-2">
          <span className="text-accent-indigo font-mono text-lg">{'>'}</span>
          <span ref={taglineRef} className="typewriter-cursor font-mono text-text-primary">
            {displayText}
          </span>
        </div>

        {/* Sub-tagline */}
        <p className="hero-sub text-text-muted text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Building practical software with clean code, open-source principles, and a love for Linux.
          Inspired by{' '}
          <span className="text-accent-amber font-medium">Linus Torvalds</span>.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-accent-indigo to-accent-cyan text-white font-semibold text-sm hover:opacity-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-accent-indigo/25"
          >
            View Projects
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="https://github.com/Krish120907"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-[#6c63ff44] text-text-muted hover:text-text-primary hover:border-accent-indigo hover:bg-surface transition-all duration-200 font-medium text-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted text-xs font-medium" style={{ opacity: 0 }}>
        <span>Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent-indigo/80 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
