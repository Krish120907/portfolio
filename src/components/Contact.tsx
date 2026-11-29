import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, Phone, ArrowUpRight, Send } from 'lucide-react'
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
      className="py-28 px-6 sm:px-10 border-b border-border relative bg-panel/30 overflow-hidden"
    >
      <div className="absolute top-6 right-0 watermark-text opacity-30 select-none">
        06 // DISPATCH
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        {/* Header */}
        <div className="contact-fade max-w-2xl mb-16">
          <div className="flex items-center gap-3 font-mono text-xs text-rust mb-3">
            <span>[ 06 ]</span>
            <span className="w-8 h-px bg-rust" />
            <span className="tracking-widest uppercase">Direct Transmission</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-txt-primary tracking-tight leading-[1.05]">
            Initiate Contact.
          </h2>
          <p className="text-txt-secondary text-base sm:text-lg mt-4">
            Available for software engineering roles, open-source initiatives, or Linux kernel discussions.
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Action Block: 8 cols */}
          <div className="contact-fade lg:col-span-8 matte-panel p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-ochre uppercase tracking-wider block mb-4 flex items-center gap-2">
                <Mail className="w-4 h-4 text-ochre" />
                // DIRECT EMAIL CHANNEL
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-txt-primary mb-4">
                krishmaurya7156@gmail.com
              </h3>
              <p className="text-txt-secondary text-sm sm:text-base max-w-xl leading-relaxed mb-8">
                Click below to launch an instant compose window in your email client or browser.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 font-mono text-xs">
              <a
                href="https://mail.google.com/mail/?view=cm&to=krishmaurya7156@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-rust hover:bg-clay text-white font-bold tracking-wider transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                OPEN GMAIL COMPOSE
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:krishmaurya7156@gmail.com"
                className="px-6 py-4 bg-surface border border-border hover:border-rust text-txt-primary tracking-wider transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                DEFAULT MAIL CLIENT (MAILTO)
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
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-surface border border-border flex items-center justify-center text-txt-muted group-hover:text-rust group-hover:border-rust transition-colors">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-txt-muted uppercase tracking-wider block mb-0.5">
                    SOURCE REPOSITORY
                  </span>
                  <span className="font-display font-bold text-base text-txt-primary group-hover:text-rust transition-colors">
                    GitHub // @Krish120907
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-txt-muted group-hover:text-rust transition-colors" />
            </a>

            <a
              href="https://www.linkedin.com/in/krish-satyprakash-maurya/"
              target="_blank"
              rel="noopener noreferrer"
              className="matte-panel matte-panel-interactive p-6 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-surface border border-border flex items-center justify-center text-txt-muted group-hover:text-ochre group-hover:border-ochre transition-colors">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-txt-muted uppercase tracking-wider block mb-0.5">
                    PROFESSIONAL NETWORK
                  </span>
                  <span className="font-display font-bold text-base text-txt-primary group-hover:text-ochre transition-colors">
                    LinkedIn // Krish Maurya
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-txt-muted group-hover:text-ochre transition-colors" />
            </a>

            <div className="matte-panel p-6 flex items-start gap-3.5">
              <div className="w-10 h-10 bg-surface border border-border flex items-center justify-center text-txt-muted flex-shrink-0">
                <Phone className="w-5 h-5 text-sage" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-txt-muted uppercase tracking-wider block mb-1">
                  TELEPHONE / WHATSAPP
                </span>
                <span className="font-mono text-sm text-txt-primary font-semibold block">
                  +91 8623007987
                </span>
                <span className="font-mono text-[10px] text-txt-muted mt-0.5 block">
                  PUNE, MAHARASHTRA, INDIA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
