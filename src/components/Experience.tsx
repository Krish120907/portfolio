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
        { opacity: 0, x: -40, skewX: -2 },
        {
          opacity: 1,
          x: 0,
          skewX: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
        }
      )
      gsap.fromTo(
        '.timeline-glow-bar',
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.chronology-list', start: 'top 80%' },
        }
      )
      gsap.fromTo(
        '.chronology-row',
        { opacity: 0, x: -50, scale: 0.97 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.2,
          ease: 'back.out(1.3)',
          scrollTrigger: { trigger: '.chronology-list', start: 'top 78%' },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-20 sm:py-28 px-4 sm:px-10 border-b border-border relative bg-panel/20 overflow-hidden"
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
        <div className="chronology-list space-y-5 relative">
          {/* Animated glowing timeline line */}
          <div className="hidden md:block absolute left-[calc(25%-1px)] top-0 bottom-0 w-px overflow-hidden">
            <div className="timeline-glow-bar h-full w-full timeline-glow-line rounded-full" />
          </div>

          {CHRONOLOGY.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="chronology-row matte-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-left group lift-card"
              >
                {/* Left Column: Date and Type */}
                <div className="md:w-1/4 font-mono text-xs flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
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
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-txt-primary mb-1 group-hover:text-rust transition-colors duration-300">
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
                  <span
                    className="inline-block px-3.5 py-1.5 rounded-full border text-xs transition-all duration-300"
                    style={{
                      borderColor: item.accent,
                      color: item.accent,
                      backgroundColor: `${item.accent}10`,
                    }}
                  >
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
