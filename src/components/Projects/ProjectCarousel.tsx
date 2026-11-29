import { useRef, useEffect, useState } from 'react'
import { pinnedProjects } from '../../data/pinnedProjects'

export default function ProjectCarousel() {
  const [current, setCurrent] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const total = pinnedProjects.length

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((i) => (i + 1) % total)
    }, 4000)
  }
  const stopAuto = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  useEffect(() => {
    startAuto()
    return stopAuto
  }, [])

  const goTo = (i: number) => {
    stopAuto()
    setCurrent(i)
    startAuto()
  }

  const prev = () => goTo((current - 1 + total) % total)
  const next = () => goTo((current + 1) % total)

  return (
    <div className="relative" onMouseEnter={stopAuto} onMouseLeave={startAuto}>
      {/* Carousel track */}
      <div className="overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {pinnedProjects.map((project) => (
            <div
              key={project.name}
              className="w-full flex-shrink-0"
            >
              <div
                className="relative p-8 sm:p-12 rounded-2xl border overflow-hidden min-h-[340px] flex flex-col justify-between"
                style={{ borderColor: `${project.color}33`, background: `linear-gradient(135deg, #141420 60%, ${project.color}11)` }}
              >
                {/* Decorative circle */}
                <div
                  className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-20"
                  style={{ backgroundColor: project.color }}
                />

                {/* Content */}
                <div>
                  {/* Featured badge */}
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
                    style={{ background: `${project.color}22`, color: project.color, border: `1px solid ${project.color}44` }}
                  >
                    ⭐ Featured Project
                  </span>

                  <h3 className="text-3xl sm:text-4xl font-black text-text-primary mb-4">{project.name}</h3>
                  <p className="text-text-muted text-base sm:text-lg leading-relaxed max-w-2xl">{project.description}</p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-mono text-text-muted border border-[#ffffff15] bg-[#ffffff05]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* GitHub link */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
                    style={{ background: `${project.color}22`, color: project.color, border: `1px solid ${project.color}44` }}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                    </svg>
                    View on GitHub
                    <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-elevated border border-[#ffffff15] text-text-muted hover:text-text-primary hover:border-accent-indigo transition-all duration-200 flex items-center justify-center z-10"
        aria-label="Previous"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-elevated border border-[#ffffff15] text-text-muted hover:text-text-primary hover:border-accent-indigo transition-all duration-200 flex items-center justify-center z-10"
        aria-label="Next"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {pinnedProjects.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-8 h-2 bg-accent-indigo' : 'w-2 h-2 bg-[#ffffff22] hover:bg-[#ffffff44]'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
