import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, MapPin, ArrowUpRight, Send, MessageSquare } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-fade',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 75%' },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-20 sm:py-28 px-4 sm:px-10 border-b border-border relative bg-panel/20 overflow-hidden"
    >
      <div className="absolute top-6 right-0 watermark-text opacity-30 select-none">
        CONTACT
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        {/* Header */}
        <div className="contact-fade max-w-2xl mb-16">
          <div className="flex items-center gap-3 font-mono text-xs text-rust mb-3">
            <span className="w-8 h-px bg-rust" />
            <span className="tracking-widest uppercase font-semibold">Direct Communication</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-txt-primary tracking-tight leading-[1.05]">
            Initiate Contact.
          </h2>
          <p className="text-txt-secondary text-base sm:text-lg mt-4">
            Available for software engineering roles, open-source initiatives, or Linux system discussions.
          </p>
        </div>

        {/* Asymmetrical Bento Grid with Rounded Surfaces */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Action Block: 8 cols */}
          <div className="contact-fade lg:col-span-8 matte-panel p-6 sm:p-12 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-ochre uppercase tracking-wider block mb-4 flex items-center gap-2 font-semibold">
                <Mail className="w-4 h-4 text-ochre" />
                Direct Email Channel
              </span>
              <h3 className="font-display font-extrabold text-xl sm:text-4xl text-txt-primary mb-4 break-all sm:break-words">
                krishmaurya7156@gmail.com
              </h3>
              <p className="text-txt-secondary text-sm sm:text-base max-w-xl leading-relaxed mb-8">
                Click below to launch an instant compose window in your email client or browser.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 font-mono text-xs">
              <a
                href="https://mail.google.com/mail/?view=cm&to=krishmaurya7156@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-rust hover:bg-clay text-white font-bold tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 hover:scale-105 shadow-md"
              >
                <Send className="w-4 h-4" />
                Open Gmail Compose
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="mailto:krishmaurya7156@gmail.com"
                className="px-6 py-4 bg-surface border border-border hover:border-rust text-txt-primary tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 hover:scale-105"
              >
                <Mail className="w-4 h-4" />
                Default Mail Client
              </a>
            </div>
          </div>

          {/* Social Directory: 4 cols */}
          <div className="contact-fade lg:col-span-4 flex flex-col gap-4">
            <a
              href="https://github.com/Krish120907"
              target="_blank"
              rel="noopener noreferrer"
              className="matte-panel matte-panel-interactive p-6 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center text-txt-muted group-hover:text-rust group-hover:border-rust transition-all group-hover:scale-105 flex-shrink-0">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-txt-muted uppercase tracking-wider block mb-0.5">
                    Source Code
                  </span>
                  <span className="font-display font-bold text-base text-txt-primary group-hover:text-rust transition-colors truncate block">
                    GitHub Profile
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-txt-muted group-hover:text-rust transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0 ml-2" />
            </a>

            <a
              href="https://www.linkedin.com/in/krish-satyprakash-maurya/"
              target="_blank"
              rel="noopener noreferrer"
              className="matte-panel matte-panel-interactive p-6 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center text-txt-muted group-hover:text-ochre group-hover:border-ochre transition-all group-hover:scale-105 flex-shrink-0">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-txt-muted uppercase tracking-wider block mb-0.5">
                    Professional Network
                  </span>
                  <span className="font-display font-bold text-base text-txt-primary group-hover:text-ochre transition-colors truncate block">
                    LinkedIn Network
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-txt-muted group-hover:text-ochre transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0 ml-2" />
            </a>

            <div className="matte-panel p-6 flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center text-txt-muted flex-shrink-0">
                <MapPin className="w-5 h-5 text-sage" />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[10px] text-txt-muted uppercase tracking-wider block mb-1">
                  Location & Availability
                </span>
                <span className="font-mono text-sm text-txt-primary font-semibold block">
                  Pune, Maharashtra, India
                </span>
                <span className="font-mono text-[11px] text-sage mt-0.5 flex items-center gap-1.5">
                  <MessageSquare className="w-3 h-3" />
                  Remote & Hybrid Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
