import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SKILL_CATEGORIES = [
  {
    label: 'Languages',
    icon: '⌨️',
    color: '#6c63ff',
    skills: ['Python', 'Java', 'C++', 'Kotlin', 'HTML', 'CSS', 'SQL'],
  },
  {
    label: 'Web & APIs',
    icon: '🌐',
    color: '#00b4d8',
    skills: ['React', 'Node.js', 'REST APIs', 'TypeScript', 'Full-Stack Dev'],
  },
  {
    label: 'Databases',
    icon: '🗄️',
    color: '#f4a261',
    skills: ['MySQL', 'SQL', 'SQLite'],
  },
  {
    label: 'AI / ML',
    icon: '🤖',
    color: '#6c63ff',
    skills: ['Machine Learning', 'TensorFlow Lite', 'Local LLMs', 'Ollama', 'NLP'],
  },
  {
    label: 'Tools & Systems',
    icon: '🐧',
    color: '#00b4d8',
    skills: ['Git', 'Linux', 'Networking', 'Android Dev', 'Docker'],
  },
]

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-category',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      )
      gsap.fromTo(
        '.skill-pill',
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1, scale: 1, duration: 0.4, stagger: 0.04, ease: 'back.out(2)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-32 px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="text-accent-cyan font-mono text-sm font-medium">02. skills</span>
          <h2 className="text-4xl sm:text-5xl font-black text-text-primary mt-2">
            What I Work With
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-accent-indigo mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.label}
              className="skill-category group p-6 rounded-2xl bg-elevated border border-[#ffffff0a] hover:border-[#6c63ff33] transition-all duration-300 card-glow"
              style={{ opacity: 0 }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${cat.color}22`, border: `1px solid ${cat.color}44` }}
                >
                  {cat.icon}
                </div>
                <h3 className="font-bold text-text-primary text-lg">{cat.label}</h3>
              </div>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-pill skill-badge px-3 py-1 rounded-full text-sm font-mono text-text-muted cursor-default"
                    style={{ opacity: 0 }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
