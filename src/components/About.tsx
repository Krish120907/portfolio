import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, GraduationCap, Building2, ShieldCheck, Quote, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mainCardRef = useRef<HTMLDivElement>(null)
  const sideColRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header fly in with skew
      gsap.fromTo(
        '.about-header',
        { opacity: 0, x: -60, skewX: -3 },
        {
          opacity: 1,
          x: 0,
          skewX: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 85%' },
        }
      )

      // Main Card sweeps in from left with perspective tilt
      gsap.fromTo(
        mainCardRef.current,
        { opacity: 0, x: -80, rotateY: 8, transformPerspective: 1200 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1.1,
          ease: 'back.out(1.3)',
          scrollTrigger: { trigger: containerRef.current, start: 'top 75%' },
        }
      )

      // Side column sweeps in from right
      gsap.fromTo(
        sideColRef.current,
        { opacity: 0, x: 80, rotateY: -8, transformPerspective: 1200 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1.1,
          ease: 'back.out(1.3)',
          scrollTrigger: { trigger: containerRef.current, start: 'top 75%' },
        }
      )

      // Stagger chips with spring bounce
      gsap.fromTo(
        '.fact-badge',
        { opacity: 0, scale: 0.6, y: 25, rotation: -4 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'back.out(2.2)',
          scrollTrigger: { trigger: mainCardRef.current, start: 'top 70%' },
        }
      )

      // Subtle parallax exit shift as you scroll past
      gsap.to(mainCardRef.current, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'center center',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-20 sm:py-28 px-4 sm:px-10 border-b border-border relative overflow-hidden"
    >
      <div className="absolute top-6 right-0 watermark-text opacity-40 select-none">
        BIOGRAPHY
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Left-Aligned Section Header */}
        <div className="about-header max-w-2xl mb-16 text-left">
          <div className="flex items-center gap-3 font-mono text-xs text-rust mb-3">
            <span className="w-8 h-px bg-rust" />
            <span className="tracking-widest uppercase font-semibold">Background</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-txt-primary tracking-tight">
            Pragmatic Engineering & Linux Foundations.
          </h2>
        </div>

        {/* Asymmetrical Bento Layout with Opposite Flight Entrances */}
        <div className="about-grid grid lg:grid-cols-12 gap-8 items-start">
          {/* Main Dossier (8 cols) - Flies in from Left */}
          <div
            ref={mainCardRef}
            className="lg:col-span-8 matte-panel p-6 sm:p-10 flex flex-col gap-5 sm:gap-6 text-left will-change-transform contact-card-hover"
          >
            <div className="flex items-center justify-between pb-4 border-b border-border font-mono text-xs text-txt-muted">
              <span>Core Philosophy & Objectives</span>
              <span className="px-3 py-1 bg-surface rounded-full">Pune, India</span>
            </div>

            <p className="text-txt-primary text-lg sm:text-xl font-medium leading-relaxed">
              I am a Computer Engineering student at Savitribai Phule Pune University (SPPU), concentrating on backend systems, local machine intelligence, and mobile sensor networks.
            </p>

            <div className="space-y-4 text-txt-secondary text-base leading-relaxed">
              <p>
                My approach to software is heavily modeled on open-source tenets: write inspectable, modular code with minimum external bloat. My foremost engineering inspiration is <strong className="text-rust font-semibold">Linus Torvalds</strong>—for the uncompromising discipline of Git and the resilience of the Linux operating system.
              </p>
              <p>
                Whether fine-tuning on-device neural inferencing for real-time pothole vibration mapping or orchestrating offline policy evaluation with local LLMs, I prioritize tools that respect user sovereignty, efficiency, and system speed.
              </p>
            </div>

            {/* Quick Specs Footprint */}
            <div className="pt-6 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
              <div className="fact-badge flex items-center gap-2.5 p-2 rounded-xl bg-surface/50 border border-border/50 hover:border-rust transition-colors">
                <MapPin className="w-4 h-4 text-rust flex-shrink-0" />
                <div>
                  <span className="text-txt-muted block text-[10px]">Location</span>
                  <span className="text-txt-primary font-medium">Pune, MH</span>
                </div>
              </div>
              <div className="fact-badge flex items-center gap-2.5 p-2 rounded-xl bg-surface/50 border border-border/50 hover:border-ochre transition-colors">
                <GraduationCap className="w-4 h-4 text-ochre flex-shrink-0" />
                <div>
                  <span className="text-txt-muted block text-[10px]">Degree</span>
                  <span className="text-txt-primary font-medium">B.Tech CSE</span>
                </div>
              </div>
              <div className="fact-badge flex items-center gap-2.5 p-2 rounded-xl bg-surface/50 border border-border/50 hover:border-slate transition-colors">
                <Building2 className="w-4 h-4 text-slate flex-shrink-0" />
                <div>
                  <span className="text-txt-muted block text-[10px]">University</span>
                  <span className="text-txt-primary font-medium">SPPU</span>
                </div>
              </div>
              <div className="fact-badge flex items-center gap-2.5 p-2 rounded-xl bg-surface/50 border border-border/50 hover:border-sage transition-colors">
                <ShieldCheck className="w-4 h-4 text-sage flex-shrink-0" />
                <div>
                  <span className="text-txt-muted block text-[10px]">Focus</span>
                  <span className="text-sage font-medium">Open Source</span>
                </div>
              </div>
            </div>
          </div>

          {/* Side Info Cards (4 cols) - Flies in from Right */}
          <div ref={sideColRef} className="lg:col-span-4 flex flex-col gap-6 text-left will-change-transform">
            {/* Linus Quote Card */}
            <div className="matte-panel p-6 bg-surface border-l-4 border-l-rust group hover:border-rust transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-rust uppercase tracking-wider font-semibold">
                  Guiding Directive
                </span>
                <Quote className="w-4 h-4 text-rust group-hover:rotate-12 transition-transform" />
              </div>
              <p className="font-display font-bold text-lg text-txt-primary italic mb-3">
                “Given enough eyeballs, all bugs are shallow.”
              </p>
              <span className="font-mono text-xs text-txt-muted">— Linus Torvalds</span>
            </div>

            {/* Active Pursuits Card */}
            <div className="matte-panel p-6 group">
              <span className="font-mono text-[11px] text-ochre uppercase tracking-wider block mb-4 font-semibold">
                Current Exploration
              </span>
              <ul className="space-y-3 font-mono text-xs text-txt-secondary">
                <li className="flex items-start gap-2.5 group-hover:translate-x-1 transition-transform">
                  <ChevronRight className="w-4 h-4 text-rust mt-0.5 flex-shrink-0" />
                  <span>Autonomous road anomaly classifiers on mobile NPU</span>
                </li>
                <li className="flex items-start gap-2.5 group-hover:translate-x-1 transition-transform delay-75">
                  <ChevronRight className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" />
                  <span>Self-hosted LLMs using Ollama for document compliance</span>
                </li>
                <li className="flex items-start gap-2.5 group-hover:translate-x-1 transition-transform delay-150">
                  <ChevronRight className="w-4 h-4 text-slate mt-0.5 flex-shrink-0" />
                  <span>High-concurrency web protocols & low-latency APIs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
