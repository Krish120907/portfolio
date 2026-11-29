import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Briefcase, GraduationCap } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const CHRONOLOGY = [
  {
    period: '2026 • Completed',
    role: 'Hybrid Internship Program',
    entity: 'My Job Grow',
    type: 'Professional Experience',
    accent: '#d96846', // rust
    icon: Briefcase,
    summary:
      'Immersive two-month hybrid program focused on enterprise development workflows, secure code pipelines, and cybersecurity upskilling.',
  },
  {
    period: 'Current • In Progress',
    role: 'B.Tech in Computer Engineering',
    entity: 'Savitribai Phule Pune University (SPPU)',
    type: 'Degree Program',
    accent: '#d4a359', // ochre
    icon: GraduationCap,
    summary:
      'Rigorous foundational engineering coursework: Operating Systems, Low-level programming, Distributed Networks, and Machine Learning architectures.',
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
        { opacity: 0, y: 30, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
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
        EXPERIENCE
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Left-Aligned Header */}
        <div className="timeline-header max-w-2xl mb-16 text-left">
          <div className="flex items-center gap-3 font-mono text-xs text-sage mb-3">
            <span className="w-8 h-px bg-sage" />
            <span className="tracking-widest uppercase font-semibold">Trajectory</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-txt-primary tracking-tight">
            Professional & Academic Path.
          </h2>
        </div>

        {/* Chronological Technical Table / List */}
        <div className="chronology-list space-y-5">
          {CHRONOLOGY.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="chronology-row matte-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-left group"
              >
                {/* Left Column: Date and Type */}
                <div className="md:w-1/4 font-mono text-xs flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${item.accent}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: item.accent }} />
                    </div>
                    <span
                      className="font-bold tracking-wider text-xs"
                      style={{ color: item.accent }}
                    >
                      {item.period}
                    </span>
                  </div>
                  <span className="text-txt-muted text-[11px] pl-10">
                    {item.type}
                  </span>
                </div>

                {/* Middle Column: Title & Entity */}
                <div className="md:w-2/4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-txt-primary mb-1 group-hover:text-rust transition-colors">
                    {item.role}
                  </h3>
                  <p className="font-mono text-xs text-txt-secondary mb-3">
                    {item.entity}
                  </p>
                  <p className="text-txt-secondary text-sm leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* Right Column: Status pill */}
                <div className="md:w-1/4 md:text-right font-mono text-xs">
                  <span className="inline-block px-3.5 py-1.5 rounded-full border border-border bg-surface text-txt-muted text-xs">
                    Verified
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
