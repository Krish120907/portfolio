import { useState, useRef, useEffect } from 'react'
import { pinnedProjects } from '../../data/pinnedProjects'
import { ArrowUpRight, Play, Pause, Layers } from 'lucide-react'
import { GithubIcon } from '../icons/BrandIcons'

export default function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const count = pinnedProjects.length

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % count)
      }, 5000)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isPaused, count])

  const project = pinnedProjects[activeIndex]

  return (
    <div
      className="matte-panel p-5 sm:p-10 relative overflow-hidden border-l-4 border-l-cobalt"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Index Tab Row */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between pb-5 sm:pb-6 mb-6 sm:mb-8 border-b border-border gap-3 sm:gap-4">
        <div className="flex items-center gap-2.5">
          <Layers className="w-4 h-4 text-cobalt flex-shrink-0" />
          <span className="font-mono text-xs uppercase tracking-wider text-txt-primary font-bold">
            Curated Highlights (0{activeIndex + 1} of 0{count})
          </span>
        </div>

        {/* Rounded Navigation Selector with Cobalt & Rust distinction */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] sm:text-xs">
          {pinnedProjects.map((p, idx) => (
            <button
              key={p.name}
              onClick={() => setActiveIndex(idx)}
              className={`px-3 sm:px-3.5 py-1.5 rounded-full border transition-all ${
                activeIndex === idx
                  ? 'border-cobalt bg-cobalt text-white font-bold scale-105 shadow-[0_4px_12px_rgba(58,134,200,0.35)]'
                  : 'border-border text-txt-muted hover:text-txt-primary hover:border-cobalt/50'
              }`}
            >
              0{idx + 1} {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Showcase Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start text-left">
        {/* Left Column: Title & Specs */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-cobalt mb-3 font-semibold">
              <span>System Architecture</span>
              <span className="text-border">•</span>
              <span className="text-txt-muted">Production Grade</span>
            </div>

            <h3 className="font-display font-black text-3xl sm:text-5xl text-txt-primary mb-5 tracking-tight">
              {project.name}
            </h3>

            <p className="text-txt-secondary text-base sm:text-lg leading-relaxed mb-8 max-w-3xl">
              {project.description}
            </p>
          </div>

          {/* Stack Chips with rounded pills */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-3.5 py-1 bg-surface border border-border rounded-full text-txt-secondary hover:border-cobalt/40 hover:text-cobalt transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Actions & Technical Snapshot */}
        <div className="lg:col-span-4 bg-surface p-6 border border-border rounded-xl flex flex-col justify-between gap-6">
          <div className="font-mono text-xs space-y-3">
            <span className="text-cobalt block uppercase tracking-wider pb-2 border-b border-border font-bold">
              Project Telemetry
            </span>
            <div className="flex justify-between">
              <span className="text-txt-muted">Source Status</span>
              <span className="text-sage font-semibold">Public Repo</span>
            </div>
            <div className="flex justify-between">
              <span className="text-txt-muted">Author</span>
              <span className="text-txt-primary">Krish Maurya</span>
            </div>
            <div className="flex justify-between">
              <span className="text-txt-muted">Inspection</span>
              <span className="text-cobalt font-medium">Available</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 font-mono text-xs">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-rust hover:bg-clay text-white font-bold text-center tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 hover:scale-105 shadow-[0_4px_16px_rgba(217,104,70,0.3)]"
            >
              <GithubIcon className="w-4 h-4" />
              Launch on GitHub
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <div className="flex items-center justify-between text-[11px] text-txt-muted px-1">
              <span className="flex items-center gap-1.5">
                {isPaused ? <Pause className="w-3 h-3 text-ochre" /> : <Play className="w-3 h-3 text-cobalt" />}
                {isPaused ? 'Paused' : 'Auto-cycling'}
              </span>
              <span>Hover to pause</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Line in Cobalt */}
      <div className="w-full bg-border h-1 rounded-full mt-8 overflow-hidden">
        <div
          className="bg-cobalt h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(58,134,200,0.6)]"
          style={{ width: `${((activeIndex + 1) / count) * 100}%` }}
        />
      </div>
    </div>
  )
}
