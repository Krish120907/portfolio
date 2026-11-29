import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code2, BrainCircuit, Network } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const SKILL_MATRIX = [
  {
    category: 'LANGUAGES & RUNTIMES',
    tag: 'CORE',
    accent: '#d96846', // rust
    icon: Code2,
    items: [
      { name: 'Python', level: 'ADVANCED', note: 'AI/ML, scripts, automation' },
      { name: 'C++', level: 'COMPETENT', note: 'Algorithms, data structures' },
      { name: 'Java', level: 'PROFICIENT', note: 'Backend OOP, design patterns' },
      { name: 'Kotlin', level: 'EXPERIENCED', note: 'Android, sensor pipelines' },
      { name: 'SQL', level: 'PROFICIENT', note: 'Relational schemas, queries' },
      { name: 'HTML5 & CSS3', level: 'EXCELLENT', note: 'Semantic, responsive markup' },
    ],
  },
  {
    category: 'INTELLIGENCE & MACHINE LEARNING',
    tag: 'EMBEDDINGS',
    accent: '#d4a359', // ochre
    icon: BrainCircuit,
    items: [
      { name: 'TensorFlow Lite', level: 'APPLIED', note: 'Mobile on-device models' },
      { name: 'Ollama & Local LLMs', level: 'APPLIED', note: 'Air-gapped inferencing' },
      { name: 'Semantic Embeddings', level: 'EXPERIENCED', note: 'Similarity matching & vector ops' },
      { name: 'Natural Language Processing', level: 'FAMILIAR', note: 'Text extraction & policy audits' },
    ],
  },
  {
    category: 'ARCHITECTURE, WEB & PLATFORMS',
    tag: 'SYSTEMS',
    accent: '#78927a', // sage
    icon: Network,
    items: [
      { name: 'REST APIs', level: 'ADVANCED', note: 'JSON serialization, contract design' },
      { name: 'React & TypeScript', level: 'PROFICIENT', note: 'Component architectures' },
      { name: 'Git & VCS', level: 'EXCELLENT', note: 'Branch models, commit hygiene' },
      { name: 'Linux Ecosystem', level: 'CORE LOVE', note: 'Bash scripting, CLI toolchains' },
      { name: 'Computer Networking', level: 'ACADEMIC', note: 'TCP/IP, sockets, protocols' },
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
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.2,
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
        02 // CAPABILITIES
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Left-Aligned Header */}
        <div className="skills-header max-w-2xl mb-16 text-left">
          <div className="flex items-center gap-3 font-mono text-xs text-ochre mb-3">
            <span>[ 02 ]</span>
            <span className="w-8 h-px bg-ochre" />
            <span className="tracking-widest uppercase">Competencies & Toolset</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-txt-primary tracking-tight">
            Engineered Capabilities.
          </h2>
          <p className="text-txt-secondary text-base mt-4">
            Structured index of languages, runtime environments, and platforms applied across production-grade and research efforts.
          </p>
        </div>

        {/* 3-Column Solid Matte Bento */}
        <div className="skills-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {SKILL_MATRIX.map((group) => {
            const Icon = group.icon
            return (
              <div
                key={group.category}
                className="skill-matrix-card matte-panel p-6 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-border font-mono text-xs">
                    <span className="text-txt-primary font-semibold tracking-wider flex items-center gap-2">
                      <Icon className="w-4 h-4" style={{ color: group.accent }} />
                      {group.category}
                    </span>
                    <span
                      className="px-2 py-0.5 border text-[10px] tracking-widest font-bold"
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
                          <span className="text-[10px] text-txt-muted tracking-wider">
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
                  className="w-12 h-1 mt-6 transition-all duration-300"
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
