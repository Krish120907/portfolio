import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CERTS = [
  {
    title: 'Cybersecurity Upskilling Course',
    issuer: 'My Job Grow',
    icon: '🔒',
    color: '#6c63ff',
  },
  {
    title: 'Crash Course on Python',
    issuer: 'Google / Coursera',
    icon: '🐍',
    color: '#00b4d8',
  },
  {
    title: 'Smart India Hackathon (SIH)',
    issuer: 'Round 2 Participant',
    icon: '🏆',
    color: '#f4a261',
  },
  {
    title: 'Avishkar Research Competition',
    issuer: 'University-Level Participant',
    icon: '🔬',
    color: '#6c63ff',
  },
]

export default function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cert-card',
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="certifications" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="text-accent-cyan font-mono text-sm font-medium">05. achievements</span>
          <h2 className="text-4xl sm:text-5xl font-black text-text-primary mt-2">
            Certifications & Achievements
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-accent-amber mx-auto mt-4 rounded-full" />
        </div>

        <div ref={trackRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTS.map((cert, i) => (
            <div
              key={i}
              className="cert-card group p-6 rounded-2xl bg-elevated border border-[#ffffff0a] hover:border-[#6c63ff33] transition-all duration-300 card-glow flex flex-col gap-4"
              style={{ opacity: 0 }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${cert.color}22`, border: `1px solid ${cert.color}44` }}
              >
                {cert.icon}
              </div>

              {/* Content */}
              <div>
                <h3 className="font-bold text-text-primary text-sm leading-snug mb-1">{cert.title}</h3>
                <p className="text-text-muted text-xs">{cert.issuer}</p>
              </div>

              {/* Accent line */}
              <div
                className="h-0.5 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                style={{ background: `linear-gradient(to right, ${cert.color}, transparent)`, width: '40%' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
