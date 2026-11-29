import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, FileText, CheckCircle2 } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const ACHIEVEMENTS = [
  {
    title: 'Smart India Hackathon (SIH)',
    role: 'Round 2 Participant',
    field: 'National Innovation',
    code: '01',
    accent: '#d96846', // rust
    icon: Award,
  },
  {
    title: 'Avishkar Research Competition',
    role: 'University-Level Participant',
    field: 'Applied Research & Prototyping',
    code: '02',
    accent: '#d4a359', // ochre
    icon: Award,
  },
  {
    title: 'Crash Course on Python',
    role: 'Google & Coursera Certified',
    field: 'Systems & Algorithmic Scripting',
    code: '03',
    accent: '#78927a', // sage
    icon: FileText,
  },
  {
    title: 'Cybersecurity Upskilling Course',
    role: 'My Job Grow',
    field: 'Information Assurance & Threat Analysis',
    code: '04',
    accent: '#60728c', // slate
    icon: FileText,
  },
]

export default function Certifications() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.achieve-card',
        { opacity: 0, y: 30, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-24 px-4 sm:px-10 border-b border-border relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10 text-left">
        <div className="flex items-center gap-3 font-mono text-xs text-rust mb-3">
          <span className="w-8 h-px bg-rust" />
          <span className="tracking-widest uppercase font-semibold">Validated Accomplishments</span>
        </div>
        <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-txt-primary tracking-tight mb-12">
          Recognitions & Credentials.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.code}
                className="achieve-card matte-panel p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-border font-mono text-xs">
                    <span className="text-txt-muted font-bold">ACH {item.code}</span>
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${item.accent}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: item.accent }} />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-lg text-txt-primary mb-2 leading-snug group-hover:text-rust transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-rust font-semibold mb-1">
                    {item.role}
                  </p>
                  <p className="text-xs text-txt-secondary">
                    {item.field}
                  </p>
                </div>

                <div className="pt-6 font-mono text-[11px] text-txt-muted flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
                  Verified Credential
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
