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
      className="matte-panel p-6 sm:p-10 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Index Tab Row */}
      <div className="flex flex-wrap items-center justify-between pb-6 mb-8 border-b border-border gap-4">
        <div className="flex items-center gap-3">
          <Layers className="w-4 h-4 text-rust" />
          <span className="font-mono text-xs uppercase tracking-widest text-txt-primary font-bold">
            CURATED HIGHLIGHTS [0{activeIndex + 1} / 0{count}]
          </span>
        </div>

        {/* Numeric Navigation Selector */}
        <div className="flex items-center gap-2 font-mono text-xs">
          {pinnedProjects.map((p, idx) => (
            <button
              key={p.name}
              onClick={() => setActiveIndex(idx)}
              className={`px-3 py-1.5 border transition-all ${
                activeIndex === idx
                  ? 'border-rust bg-rust text-white font-bold'
                  : 'border-border text-txt-muted hover:text-txt-primary hover:border-txt-muted'
              }`}
            >
              0{idx + 1} // {p.name.slice(0, 8).toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Showcase Grid (Asymmetrical 2 columns) */}
      <div className="grid lg:grid-cols-12 gap-8 items-start text-left">
        {/* Left Column: Title & Specs */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-ochre mb-3">
              <span>SYSTEM ARCHITECTURE</span>
              <span>//</span>
              <span className="uppercase text-txt-muted">PRODUCTION READY</span>
            </div>

            <h3 className="font-display font-black text-3xl sm:text-5xl text-txt-primary mb-5 tracking-tight">
              {project.name}
            </h3>

            <p className="text-txt-secondary text-base sm:text-lg leading-relaxed mb-8 max-w-3xl">
              {project.description}
            </p>
          </div>

          {/* Stack Chips */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-3 py-1 bg-surface border border-border text-txt-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Actions & Technical Snapshot */}
        <div className="lg:col-span-4 bg-surface p-6 border border-border flex flex-col justify-between gap-6">
          <div className="font-mono text-xs space-y-3">
            <span className="text-txt-muted block uppercase tracking-wider pb-2 border-b border-border">
              // TELEMETRY
            </span>
            <div className="flex justify-between">
              <span className="text-txt-muted">SOURCE STATUS</span>
              <span className="text-sage font-semibold">PUBLIC REPO</span>
            </div>
            <div className="flex justify-between">
              <span className="text-txt-muted">AUTHOR</span>
              <span className="text-txt-primary">KRISH MAURYA</span>
            </div>
            <div className="flex justify-between">
              <span className="text-txt-muted">INSPECTION</span>
              <span className="text-ochre">AVAILABLE</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 font-mono text-xs">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-rust hover:bg-clay text-white font-bold text-center tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              LAUNCH GITHUB REPO
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <div className="flex items-center justify-between text-[11px] text-txt-muted px-1">
              <span className="flex items-center gap-1.5">
                {isPaused ? <Pause className="w-3 h-3 text-ochre" /> : <Play className="w-3 h-3 text-sage" />}
                {isPaused ? 'PAUSED' : 'AUTO-CYCLING'}
              </span>
              <span>HOVER TO FREEZE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full bg-border h-0.5 mt-8 overflow-hidden">
        <div
          className="bg-rust h-full transition-all duration-500 ease-out"
          style={{ width: `${((activeIndex + 1) / count) * 100}%` }}
        />
      </div>
    </div>
  )
}
