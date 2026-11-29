import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const QUICK_FACTS = [
  { icon: '📍', label: 'Pune, Maharashtra' },
  { icon: '🎓', label: 'SPPU — B.Tech CSE' },
  { icon: '🐧', label: 'Linux Enthusiast' },
  { icon: '🔓', label: 'Open Source' },
  { icon: '🤖', label: 'AI/ML Explorer' },
]

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )
      gsap.fromTo(
        rightRef.current,
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )
      gsap.fromTo(
        '.fact-chip',
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: '.facts-row', start: 'top 85%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="text-center mb-20">
        <span className="text-accent-indigo font-mono text-sm font-medium">01. about</span>
        <h2 className="text-4xl sm:text-5xl font-black text-text-primary mt-2">
          Who I Am
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-accent-indigo to-accent-cyan mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — Visual */}
        <div ref={leftRef} className="flex flex-col items-center lg:items-start gap-8" style={{ opacity: 0 }}>
          {/* Code-themed avatar block */}
          <div className="relative w-72 h-72">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-2xl border-2 border-dashed border-accent-indigo/30 animate-spin" style={{ animationDuration: '20s' }} />
            {/* Inner card */}
            <div className="absolute inset-4 rounded-xl bg-surface border border-[#6c63ff33] flex flex-col items-center justify-center gap-3 overflow-hidden">
              {/* Terminal-style monogram */}
              <div className="font-mono text-6xl font-black gradient-text">KM</div>
              <div className="text-xs font-mono text-text-muted">
                <span className="text-accent-cyan">git</span> commit <span className="text-accent-amber">-m</span>
                <br />
                <span className="text-text-primary">"building cool stuff"</span>
              </div>
              {/* Decoration dots */}
              <div className="absolute top-3 left-3 flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-400/70" />
                <div className="w-2 h-2 rounded-full bg-yellow-400/70" />
                <div className="w-2 h-2 rounded-full bg-green-400/70" />
              </div>
            </div>
            {/* Corner accents */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-accent-cyan/50 rounded-tr-2xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-accent-amber/50 rounded-bl-2xl" />
          </div>
        </div>

        {/* Right — Text */}
        <div ref={rightRef} className="flex flex-col gap-6" style={{ opacity: 0 }}>
          <div className="space-y-4 text-text-muted text-lg leading-relaxed">
            <p>
              I'm a <span className="text-text-primary font-semibold">Computer Engineering student at SPPU</span>, passionate about software development, AI/ML, and networking. I love building practical projects that solve real problems.
            </p>
            <p>
              An avid <span className="text-accent-cyan font-medium">Linux</span> and <span className="text-accent-indigo font-medium">open source</span> advocate — my idol is{' '}
              <span className="text-accent-amber font-semibold">Linus Torvalds</span>. I believe in writing clean, purposeful code and contributing back to the community.
            </p>
            <p>
              I thrive in projects that sit at the intersection of <span className="text-text-primary">hardware and software</span> — from on-device ML models to full-stack web apps.
            </p>
          </div>

          {/* Quick facts */}
          <div className="facts-row flex flex-wrap gap-3 pt-2">
            {QUICK_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="fact-chip flex items-center gap-2 px-4 py-2 rounded-full bg-elevated border border-[#6c63ff22] text-sm text-text-muted hover:border-accent-indigo/50 hover:text-text-primary transition-all duration-200 cursor-default"
                style={{ opacity: 0 }}
              >
                <span>{fact.icon}</span>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
