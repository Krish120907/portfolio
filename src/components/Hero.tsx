import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowDown, ArrowUpRight, Cpu, Activity, Award, GraduationCap } from 'lucide-react'
import { GithubIcon } from './icons/BrandIcons'

const ROLES = [
  'ENGINEERING SYSTEMS & DISTRIBUTED WORKFLOWS',
  'LINUX KERNEL OBSERVER & OPEN SOURCE ARCHITECT',
  'COMFORT-FIRST SENSOR NAVIGATION [CHALSMOOTH]',
  'LOCAL EMBEDDINGS & COMPLIANCE GAP ANALYSIS',
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [deleting, setDeleting] = useState(false)

  // Typewriter effect
  useEffect(() => {
    const fullText = ROLES[roleIndex]
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (typedText.length < fullText.length) {
            setTypedText(fullText.slice(0, typedText.length + 1))
          } else {
            setTimeout(() => setDeleting(true), 2400)
          }
        } else {
          if (typedText.length > 0) {
            setTypedText(fullText.slice(0, typedText.length - 1))
          } else {
            setDeleting(false)
            setRoleIndex((prev) => (prev + 1) % ROLES.length)
          }
        }
      },
      deleting ? 25 : 60
    )
    return () => clearTimeout(timeout)
  }, [typedText, deleting, roleIndex])

  // GSAP Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo('.hero-tag', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, delay: 0.1 })
        .fromTo('.hero-title-line', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.15 }, '-=0.5')
        .fromTo('.hero-spec', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, '-=0.4')
        .fromTo(rightColRef.current, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 1 }, '-=0.6')
        .fromTo('.stat-box', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1 }, '-=0.4')
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-20 px-6 sm:px-10 flex flex-col justify-center border-b border-border tech-grid overflow-hidden"
    >
      {/* Background Section Watermark */}
      <div className="absolute top-12 -right-10 watermark-text select-none">
        ENGINEER
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Hero Title & Editorial Bio */}
        <div ref={leftColRef} className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Status badge */}
          <div className="hero-tag inline-flex items-center gap-3 px-3 py-1.5 bg-panel border border-border font-mono text-xs text-txt-secondary mb-8">
            <span className="w-2 h-2 rounded-full bg-sage animate-ping" />
            <span className="text-txt-primary font-semibold">AVAILABLE</span>
            <span className="text-border">|</span>
            <span>COMPUTER ENGINEERING @ SPPU</span>
          </div>

          {/* Main Giant Display Typography */}
          <div className="overflow-hidden mb-6">
            <h1 className="font-display font-extrabold text-5xl sm:text-7xl xl:text-8xl tracking-tight text-txt-primary leading-[0.95]">
              <span className="block hero-title-line">KRISH</span>
              <span className="block hero-title-line text-rust">MAURYA.</span>
            </h1>
          </div>

          {/* Typewriter role banner */}
          <div className="hero-spec w-full font-mono text-xs sm:text-sm tracking-wider text-ochre bg-panel/70 border-l-2 border-rust px-4 py-2.5 mb-8">
            <span className="text-rust mr-2">&gt;</span>
            <span className="terminal-cursor text-txt-primary font-medium">{typedText}</span>
          </div>

          {/* Editorial manifesto */}
          <p className="hero-spec text-txt-secondary text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
            Designing resilient software architectures with strict reliance on open-source toolchains and Linux systems.
            Inspired by Linus Torvalds’ ethos: <em className="text-txt-primary not-italic font-semibold">“Talk is cheap. Show me the code.”</em>
          </p>

          {/* Asymmetric action buttons */}
          <div className="hero-spec flex flex-wrap gap-4 items-center font-mono text-xs">
            <a
              href="#projects"
              className="px-6 py-4 bg-rust hover:bg-clay text-white font-bold tracking-wider flex items-center gap-2.5 transition-colors shadow-sm"
            >
              EXPLORE INDEXED WORK
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/Krish120907"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 bg-panel border border-border hover:border-rust text-txt-primary tracking-wider transition-colors flex items-center gap-2"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              VIEW GITHUB ARCHIVE
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right Column: Technical Stats & Terminal Telemetry */}
        <div ref={rightColRef} className="lg:col-span-5 flex flex-col gap-5">
          {/* Bento Card 1: System Telemetry */}
          <div className="stat-box matte-panel p-6">
            <div className="flex items-center justify-between pb-4 border-b border-border font-mono text-xs text-txt-muted mb-4">
              <span className="flex items-center gap-2 text-txt-secondary">
                <Cpu className="w-3.5 h-3.5 text-rust" />
                ENVIRONMENT & CORE SPEC
              </span>
              <span>HOST: ARCH/DEBIAN</span>
            </div>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between py-1 border-b border-border/40">
                <span className="text-txt-muted">SYSTEM PHILOSOPHY</span>
                <span className="text-txt-primary font-medium">UNIX / OPEN SOURCE</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/40">
                <span className="text-txt-muted">IDOL / MENTOR REF</span>
                <span className="text-ochre font-medium">LINUS TORVALDS</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/40">
                <span className="text-txt-muted">PRIMARY COMPILERS</span>
                <span className="text-txt-primary font-medium">GCC / CLANG / PYTHON / JDK</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-txt-muted">STATUS</span>
                <span className="text-sage font-medium flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-sage" />
                  ACTIVE DEVELOPMENT
                </span>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Quick Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="stat-box matte-panel p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-txt-muted">COMPETITION</span>
                <Award className="w-4 h-4 text-rust" />
              </div>
              <span className="font-display font-extrabold text-2xl text-rust">SIH R2</span>
              <p className="text-xs text-txt-secondary mt-1">Smart India Hackathon Participant</p>
            </div>
            <div className="stat-box matte-panel p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-txt-muted">ACADEMIC</span>
                <GraduationCap className="w-4 h-4 text-ochre" />
              </div>
              <span className="font-display font-extrabold text-2xl text-ochre">90% SSC</span>
              <p className="text-xs text-txt-secondary mt-1">Foundational Engineering Merit</p>
            </div>
          </div>

          {/* Bento Card 3: Direct Link Tile */}
          <div className="stat-box matte-panel matte-panel-interactive p-5 flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] text-txt-muted uppercase tracking-wider block">Featured Repository</span>
              <span className="font-display font-bold text-base text-txt-primary">ChalSmooth Navigation</span>
            </div>
            <a
              href="https://github.com/Krish120907/ChalSmooth"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-surface border border-border hover:border-rust flex items-center justify-center text-txt-primary hover:text-rust transition-colors"
              aria-label="View ChalSmooth on GitHub"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
