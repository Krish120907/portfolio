import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, Cpu, Activity, Award, Sparkles } from 'lucide-react'
import { GithubIcon } from './icons/BrandIcons'

gsap.registerPlugin(ScrollTrigger)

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
  const telemetryCardRef = useRef<HTMLDivElement>(null)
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
      deleting ? 20 : 55
    )
    return () => clearTimeout(timeout)
  }, [typedText, deleting, roleIndex])

  // GSAP Entrance & Scroll-driven section fly morph
  useEffect(() => {
    const ctx = gsap.context(() => {
      // --- Hero tag slides in from above ---
      gsap.from('.hero-tag', {
        opacity: 0,
        y: -20,
        duration: 0.7,
        ease: 'power3.out',
      })

      // --- Title lines spring in with stagger ---
      gsap.from('.hero-title-line', {
        opacity: 0,
        y: 70,
        skewY: 4,
        duration: 1,
        stagger: 0.12,
        delay: 0.1,
        ease: 'expo.out',
      })

      // --- Sub-items fade up after title ---
      gsap.from('.hero-spec', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.1,
        delay: 0.4,
        ease: 'power3.out',
      })

      // --- Right column bounces in from right ---
      gsap.from(rightColRef.current, {
        opacity: 0,
        x: 60,
        duration: 1,
        delay: 0.2,
        ease: 'back.out(1.4)',
      })

      // --- Stat boxes cascade in ---
      gsap.from('.stat-box', {
        opacity: 0,
        y: 30,
        scale: 0.95,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.35,
        ease: 'back.out(1.6)',
      })

      // --- Scroll: left col drifts up, right col slides down (parallax) ---
      gsap.to(rightColRef.current, {
        y: 120,
        scale: 0.95,
        opacity: 0.7,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      gsap.to(leftColRef.current, {
        y: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      // --- Watermark parallax ---
      gsap.to('.hero-watermark', {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Interactive 3D Card Tilt for Telemetry Card — spring-smooth via gsap
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!telemetryCardRef.current) return
    const rect = telemetryCardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(telemetryCardRef.current, {
      rotateY: x * 0.045,
      rotateX: -y * 0.045,
      translateY: -6,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 1000,
    })
  }

  const handleMouseLeave = () => {
    if (!telemetryCardRef.current) return
    gsap.to(telemetryCardRef.current, {
      rotateY: 0,
      rotateX: 0,
      translateY: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
      transformPerspective: 1000,
    })
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-20 px-6 sm:px-10 flex flex-col justify-center border-b border-border tech-grid overflow-hidden"
    >
      {/* Background Section Watermark */}
      <div className="absolute top-12 -right-10 watermark-text select-none hero-watermark">
        ENGINEER
      </div>

      {/* Floating ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="particle-dot absolute rounded-full"
            style={{
              width: `${3 + (i % 3)}px`,
              height: `${3 + (i % 3)}px`,
              left: `${10 + i * 11}%`,
              top: `${15 + (i * 17) % 65}%`,
              background: i % 3 === 0 ? '#d96846' : i % 3 === 1 ? '#3a86c8' : '#d4a359',
              opacity: 0.25,
              '--dur': `${6 + i * 1.3}s`,
              '--delay': `${i * 0.7}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Hero Title & Editorial Bio */}
        <div ref={leftColRef} className="lg:col-span-7 flex flex-col items-start text-left will-change-transform">
          {/* Status badge */}
          <div className="hero-tag inline-flex items-center gap-3 px-4 py-2 bg-panel border border-border hover:border-cobalt/50 rounded-full font-mono text-xs text-txt-secondary mb-8 shadow-sm transition-all duration-300 hover:shadow-[0_0_16px_rgba(58,134,200,0.12)]">
            <span className="relative flex w-2.5 h-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cobalt opacity-60" />
              <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-cobalt" />
            </span>
            <span className="text-txt-primary font-semibold">Available for Opportunities</span>
            <span className="text-border">•</span>
            <span className="text-cobalt font-medium">Computer Engineering at SPPU</span>
          </div>

          {/* Main Giant Display Typography — clipped for stagger entrance */}
          <div className="mb-6 overflow-hidden">
            <h1 className="font-display font-extrabold text-5xl sm:text-7xl xl:text-8xl tracking-tight text-txt-primary leading-[0.95]">
              <span className="block hero-title-line">KRISH</span>
              <span className="block hero-title-line">
                <span className="text-rust">MAURYA</span>
                <span className="text-cobalt">.</span>
              </span>
            </h1>
          </div>

          {/* Typewriter role banner */}
          <div className="hero-spec w-full font-mono text-xs sm:text-sm tracking-wider text-ochre bg-panel/70 border border-border hover:border-cobalt/40 rounded-xl px-4 py-3 mb-8 transition-all duration-300 relative overflow-hidden group">
            {/* Subtle shimmer sweep on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent 20%, rgba(58,134,200,0.05) 50%, transparent 80%)' }} />
            <span className="text-cobalt font-bold mr-2">&gt;</span>
            <span className="terminal-cursor text-txt-primary font-medium">{typedText}</span>
          </div>

          {/* Editorial manifesto */}
          <p className="hero-spec text-txt-secondary text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
            Designing resilient software architectures with strict reliance on open-source toolchains and Linux systems.
            Inspired by Linus Torvalds' ethos: <em className="text-txt-primary not-italic font-semibold">"Talk is cheap. Show me the code."</em>
          </p>

          {/* Action buttons */}
          <div className="hero-spec flex flex-wrap gap-4 items-center font-mono text-xs">
            <a
              href="#projects"
              className="group/btn px-7 py-4 bg-rust hover:bg-clay text-white font-bold tracking-wider rounded-xl flex items-center gap-2.5 transition-all shadow-[0_4px_20px_rgba(217,104,70,0.35)] hover:shadow-[0_6px_28px_rgba(217,104,70,0.5)] hover:scale-[1.03] active:scale-95"
            >
              Explore Projects
              <ArrowDown className="w-4 h-4 animate-bounce group-hover/btn:animate-none group-hover/btn:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="https://github.com/Krish120907"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-panel border border-border hover:border-cobalt rounded-xl text-txt-primary hover:text-cobalt tracking-wider transition-all flex items-center gap-2.5 hover:scale-[1.03] active:scale-95 hover:shadow-[0_4px_20px_rgba(58,134,200,0.18)]"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub Profile
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Right Column: Technical Stats & Morphable Telemetry */}
        <div ref={rightColRef} className="lg:col-span-5 flex flex-col gap-5 will-change-transform">
          {/* Bento Card 1: 3D Interactive System Telemetry */}
          <div
            ref={telemetryCardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="stat-box matte-panel p-7 border-t-2 border-t-cobalt relative overflow-hidden cursor-default"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Scan-line overlay */}
            <div className="scan-overlay" />
            {/* Top glow strip */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cobalt/40 to-transparent" />
            <div className="flex items-center justify-between pb-4 border-b border-border font-mono text-xs text-txt-muted mb-4">
              <span className="flex items-center gap-2 text-txt-secondary font-medium">
                <Cpu className="w-4 h-4 text-cobalt animate-spin-slow" />
                Environment & Core Spec
              </span>
              <span className="px-2.5 py-0.5 bg-surface text-cobalt font-semibold border border-cobalt/30 rounded-full text-[10px]">Arch & Debian</span>
            </div>
            <div className="space-y-3 font-mono text-xs">
              {[
                { label: 'System Philosophy', value: 'Unix & Open Source', color: undefined },
                { label: 'Mentor Reference', value: 'Linus Torvalds', color: '#d4a359' },
                { label: 'Primary Compilers', value: 'GCC, Clang, Python, JDK', color: undefined },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex justify-between py-1.5 border-b border-border/40 group/row">
                  <span className="text-txt-muted group-hover/row:text-txt-secondary transition-colors">{label}</span>
                  <span className="font-medium transition-colors" style={color ? { color } : undefined}>
                    {value}
                  </span>
                </div>
              ))}
              <div className="flex justify-between py-1.5">
                <span className="text-txt-muted">Status</span>
                <span className="text-cobalt font-medium flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cobalt animate-pulse" />
                  Active Development
                </span>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Innovation Highlights */}
          <div className="grid grid-cols-2 gap-4">
            <div className="stat-box matte-panel p-5 group hover:border-rust transition-all duration-300 hover:shadow-[0_8px_24px_rgba(217,104,70,0.12)] lift-card">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-txt-muted">Hackathon</span>
                <Award className="w-4 h-4 text-rust group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="font-display font-extrabold text-2xl text-rust">SIH R2</span>
              <p className="text-xs text-txt-secondary mt-1">Smart India Hackathon Participant</p>
            </div>
            <div className="stat-box matte-panel p-5 group hover:border-cobalt transition-all duration-300 hover:shadow-[0_8px_24px_rgba(58,134,200,0.12)] lift-card">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-txt-muted">Research</span>
                <Sparkles className="w-4 h-4 text-cobalt group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="font-display font-extrabold text-2xl text-cobalt">Avishkar</span>
              <p className="text-xs text-txt-secondary mt-1">University Level Research Meet</p>
            </div>
          </div>

          {/* Bento Card 3: Interactive Link Tile */}
          <div className="stat-box matte-panel matte-panel-interactive p-6 flex items-center justify-between group lift-card">
            <div>
              <span className="font-mono text-[10px] text-cobalt uppercase tracking-wider block mb-0.5 font-semibold">Featured Initiative</span>
              <span className="font-display font-bold text-lg text-txt-primary group-hover:text-cobalt transition-colors duration-300">ChalSmooth Navigation</span>
            </div>
            <a
              href="https://github.com/Krish120907/ChalSmooth"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 bg-surface border border-border rounded-xl group-hover:border-cobalt group-hover:bg-cobalt/10 flex items-center justify-center text-txt-primary group-hover:text-cobalt transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 shadow-sm"
              aria-label="View ChalSmooth on GitHub"
            >
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
