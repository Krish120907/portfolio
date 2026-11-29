import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CHRONOLOGY = [
  {
    period: '2026 // COMPLETED',
    role: 'Hybrid Internship Program',
    entity: 'My Job Grow',
    type: 'PRACTICE',
    accent: '#d96846', // rust
    summary:
      'Immersive two-month hybrid program focused on enterprise development workflows, secure code pipelines, and cybersecurity upskilling.',
  },
  {
    period: 'CURRENT // IN PROGRESS',
    role: 'B.Tech in Computer Engineering',
    entity: 'Savitribai Phule Pune University (SPPU)',
    type: 'ACADEMIC',
    accent: '#d4a359', // ochre
    summary:
      'Rigorous foundational engineering coursework: Operating Systems, Low-level programming, Distributed Networks, and Machine Learning architectures.',
  },
  {
    period: 'FOUNDATIONAL',
    role: 'Higher Secondary Certificate (HSC)',
    entity: 'AGC — 72.17%',
    type: 'ACADEMIC',
    accent: '#78927a', // sage
    summary: 'Higher secondary coursework in Physics, Mathematics, and Computer Science fundamentals.',
  },
  {
    period: 'FOUNDATIONAL',
    role: 'Secondary School Certificate (SSC)',
    entity: 'MMMS — 90.00%',
    type: 'ACADEMIC',
    accent: '#60728c', // slate
    summary: 'Secondary graduation with high distinction (90.00%), establishing academic discipline.',
  },
]

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-header',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
        }
      )
      gsap.fromTo(
        '.chronology-row',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.chronology-list', start: 'top 75%' },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-28 px-6 sm:px-10 border-b border-border relative bg-panel/30 overflow-hidden"
    >
      <div className="absolute top-6 right-0 watermark-text opacity-30 select-none">
        04 // TIMELINE
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Left-Aligned Header */}
        <div className="timeline-header max-w-2xl mb-16 text-left">
          <div className="flex items-center gap-3 font-mono text-xs text-sage mb-3">
            <span>[ 04 ]</span>
            <span className="w-8 h-px bg-sage" />
            <span className="tracking-widest uppercase">Trajectory</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-txt-primary tracking-tight">
            Academic & Industry Record.
          </h2>
        </div>

        {/* Chronological Technical Table / List */}
        <div className="chronology-list space-y-4">
          {CHRONOLOGY.map((item, idx) => (
            <div
              key={idx}
              className="chronology-row matte-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-left"
            >
              {/* Left Column: Date and Type */}
              <div className="md:w-1/4 font-mono text-xs flex flex-col gap-2">
                <span
                  className="font-bold tracking-widest text-[11px]"
                  style={{ color: item.accent }}
                >
                  {item.period}
                </span>
                <span className="text-txt-muted uppercase tracking-wider text-[10px]">
                  TYPE // {item.type}
                </span>
              </div>

              {/* Middle Column: Title & Entity */}
              <div className="md:w-2/4">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-txt-primary mb-1">
                  {item.role}
                </h3>
                <p className="font-mono text-xs text-txt-secondary mb-3">
                  {item.entity}
                </p>
                <p className="text-txt-secondary text-sm leading-relaxed">
                  {item.summary}
                </p>
              </div>

              {/* Right Column: Distinct Indicator */}
              <div className="md:w-1/4 md:text-right font-mono text-xs">
                <span className="inline-block px-3 py-1.5 border border-border text-txt-muted">
                  VERIFIED RECORD
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
