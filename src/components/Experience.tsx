import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TIMELINE = [
  {
    type: 'experience',
    title: 'Hybrid Internship Program',
    org: 'My Job Grow',
    period: 'March 2026 · 2 months',
    desc: 'Participated in a hybrid internship program, gaining hands-on exposure to professional software workflows and cybersecurity practices.',
    icon: '💼',
    color: '#6c63ff',
  },
  {
    type: 'education',
    title: 'B.Tech — Computer Engineering',
    org: 'Savitribai Phule Pune University (SPPU)',
    period: 'Pursuing',
    desc: 'Studying computer engineering with a focus on software development, AI/ML, and networking fundamentals.',
    icon: '🎓',
    color: '#00b4d8',
  },
  {
    type: 'education',
    title: 'HSC — 72.17%',
    org: 'AGC',
    period: 'Completed',
    desc: 'Higher Secondary Certificate with strong performance in science and mathematics.',
    icon: '📚',
    color: '#f4a261',
  },
  {
    type: 'education',
    title: 'SSC — 90.00%',
    org: 'MMMS',
    period: 'Completed',
    desc: 'Secondary School Certificate with 90% aggregate, demonstrating academic excellence from an early stage.',
    icon: '🏫',
    color: '#6c63ff',
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-item',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      )
      gsap.fromTo(
        '.timeline-line-fill',
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1, duration: 1.5, ease: 'power2.inOut',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="py-32 px-6 bg-surface/30">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="text-accent-amber font-mono text-sm font-medium">04. experience</span>
          <h2 className="text-4xl sm:text-5xl font-black text-text-primary mt-2">
            My Journey
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-amber to-accent-indigo mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-[#ffffff0a]">
            <div className="timeline-line-fill absolute inset-0 timeline-line rounded-full" />
          </div>

          <div className="flex flex-col gap-10 pl-16">
            {TIMELINE.map((item, i) => (
              <div
                key={i}
                className="timeline-item relative group"
                style={{ opacity: 0 }}
              >
                {/* Dot */}
                <div
                  className="absolute -left-16 top-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${item.color}22`, border: `1px solid ${item.color}44` }}
                >
                  {item.icon}
                </div>

                {/* Card */}
                <div className="p-6 rounded-2xl bg-elevated border border-[#ffffff0a] hover:border-[#6c63ff22] transition-all duration-300 card-glow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h3 className="font-bold text-text-primary text-lg">{item.title}</h3>
                    <span
                      className="text-xs font-mono px-3 py-1 rounded-full whitespace-nowrap"
                      style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}33` }}
                    >
                      {item.period}
                    </span>
                  </div>
                  <p className="text-accent-indigo font-medium text-sm mb-3">{item.org}</p>
                  <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
