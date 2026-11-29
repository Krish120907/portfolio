import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code2, BrainCircuit, Network } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const SKILL_MATRIX = [
  {
    category: 'Languages & Runtimes',
    tag: 'Core',
    accent: '#d96846', // rust
    icon: Code2,
    items: [
      { name: 'Python', level: 'Advanced', note: 'AI/ML, automation, workflows' },
      { name: 'C++', level: 'Competent', note: 'Algorithms, low-level architecture' },
      { name: 'Java', level: 'Proficient', note: 'Backend OOP, design patterns' },
      { name: 'Kotlin', level: 'Experienced', note: 'Android, sensor pipelines' },
      { name: 'SQL', level: 'Proficient', note: 'Relational schemas & database design' },
      { name: 'HTML5 & CSS3', level: 'Excellent', note: 'Semantic, responsive styling' },
    ],
  },
  {
    category: 'Intelligence & Machine Learning',
    tag: 'Embeddings',
    accent: '#d4a359', // ochre
    icon: BrainCircuit,
    items: [
      { name: 'TensorFlow Lite', level: 'Applied', note: 'On-device neural execution' },
      { name: 'Ollama & Local LLMs', level: 'Applied', note: 'Air-gapped model inferencing' },
      { name: 'Semantic Embeddings', level: 'Experienced', note: 'Vector similarity & search' },
      { name: 'Natural Language Processing', level: 'Familiar', note: 'Document audits & policy extraction' },
    ],
  },
  {
    category: 'Architecture, Web & Systems',
    tag: 'Systems',
    accent: '#78927a', // sage
    icon: Network,
    items: [
      { name: 'REST APIs', level: 'Advanced', note: 'Endpoints, JSON contracts' },
      { name: 'React & TypeScript', level: 'Proficient', note: 'Component architectures & state' },
      { name: 'Git & Version Control', level: 'Excellent', note: 'Branching, PRs, git workflows' },
      { name: 'Linux Ecosystem', level: 'Core Love', note: 'Shell scripting, POSIX CLI' },
      { name: 'Computer Networking', level: 'Academic', note: 'TCP/IP, sockets, protocols' },
    ],
  },
]

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-header',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
        }
      )
      gsap.fromTo(
        '.skill-matrix-card',
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.skills-grid', start: 'top 75%' },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={containerRef}
      className="py-28 px-6 sm:px-10 border-b border-border relative bg-panel/30 overflow-hidden"
    >
      <div className="absolute top-6 right-0 watermark-text opacity-30 select-none">
        CAPABILITIES
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Left-Aligned Header */}
        <div className="skills-header max-w-2xl mb-16 text-left">
          <div className="flex items-center gap-3 font-mono text-xs text-ochre mb-3">
            <span className="w-8 h-px bg-ochre" />
            <span className="tracking-widest uppercase font-semibold">Competencies & Toolset</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-txt-primary tracking-tight">
            Engineered Capabilities.
          </h2>
          <p className="text-txt-secondary text-base mt-4">
            Structured index of languages, runtime environments, and platforms applied across production-grade and research efforts.
          </p>
        </div>

        {/* 3-Column Solid Matte Bento with Rounded Cards */}
        <div className="skills-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {SKILL_MATRIX.map((group) => {
            const Icon = group.icon
            return (
              <div
                key={group.category}
                className="skill-matrix-card matte-panel p-7 flex flex-col justify-between text-left group"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-border font-mono text-xs">
                    <span className="text-txt-primary font-semibold tracking-wider flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ backgroundColor: `${group.accent}20` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: group.accent }} />
                      </div>
                      {group.category}
                    </span>
                    <span
                      className="px-2.5 py-0.5 rounded-full border text-[10px] tracking-wider font-semibold"
                      style={{ borderColor: group.accent, color: group.accent }}
                    >
                      {group.tag}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="group/item pb-3 border-b border-border/30 last:border-none transition-colors"
                      >
                        <div className="flex items-center justify-between font-mono text-xs mb-1">
                          <span className="text-txt-primary font-bold group-hover/item:text-rust transition-colors">
                            {item.name}
                          </span>
                          <span className="text-[10px] text-txt-muted tracking-wider bg-surface px-2 py-0.5 rounded-md">
                            {item.level}
                          </span>
                        </div>
                        <p className="text-xs text-txt-muted group-hover/item:text-txt-secondary transition-colors">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Footer Accent */}
                <div
                  className="w-12 h-1 rounded-full mt-6 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: group.accent }}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
