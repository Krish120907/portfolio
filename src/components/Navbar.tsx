import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'experience', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-canvas/90 border-b border-border py-3 shadow-[0_4px_24px_rgba(0,0,0,0.4)] backdrop-blur-xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-10 flex items-center justify-between">
        {/* Monogram branding with prominent cobalt focus ring */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-panel border border-border rounded-xl group-hover:border-cobalt flex items-center justify-center transition-all group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(58,134,200,0.25)]">
            <span className="font-display font-extrabold text-lg text-txt-primary group-hover:text-cobalt transition-colors">
              KM
            </span>
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="font-mono text-xs uppercase tracking-widest text-txt-primary font-semibold flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cobalt" />
              Krish Maurya
            </span>
            <span className="font-mono text-[11px] text-txt-muted">
              Software & Open Source
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 bg-panel/60 border border-border px-6 py-2 rounded-full">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = activeSection === id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`font-mono text-xs tracking-wider transition-all duration-250 relative py-1 ${
                  isActive
                    ? 'text-cobalt font-bold'
                    : 'text-txt-secondary hover:text-txt-primary'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-cobalt rounded-full transition-all duration-350 ${
                    isActive ? 'w-full shadow-[0_0_10px_rgba(58,134,200,0.5)]' : 'w-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        {/* Right action links with full brand words */}
        <div className="hidden sm:flex items-center gap-3 font-mono text-xs">
          <a
            href="https://github.com/Krish120907"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-panel border border-border rounded-full hover:border-cobalt text-txt-secondary hover:text-txt-primary transition-all flex items-center gap-2 hover:scale-105"
          >
            <GithubIcon className="w-4 h-4 text-txt-secondary" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/krish-satyprakash-maurya/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-cobalt hover:bg-cobalt-deep border border-cobalt rounded-full text-white font-medium transition-all flex items-center gap-2 hover:scale-105 shadow-[0_4px_14px_rgba(58,134,200,0.3)]"
          >
            <LinkedinIcon className="w-4 h-4" />
            LinkedIn
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-txt-secondary hover:text-txt-primary"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-6 h-6 text-cobalt" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-panel/95 backdrop-blur-xl border-b border-border px-5 py-5 rounded-b-2xl flex flex-col gap-2 shadow-2xl">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = activeSection === id
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`font-mono text-sm tracking-wider py-2.5 px-3 rounded-xl border-b border-border/30 last:border-none transition-colors flex items-center justify-between ${
                  isActive
                    ? 'text-cobalt bg-cobalt/10 font-bold'
                    : 'text-txt-secondary hover:text-cobalt hover:bg-surface/50'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />}
              </a>
            )
          })}
          <div className="flex gap-4 pt-3 mt-1 border-t border-border/50 font-mono text-xs px-3">
            <a href="https://github.com/Krish120907" target="_blank" rel="noopener noreferrer" className="text-rust flex items-center gap-1.5 py-1">
              <GithubIcon className="w-4 h-4" /> GitHub <ArrowUpRight className="w-3 h-3" />
            </a>
            <a href="https://www.linkedin.com/in/krish-satyprakash-maurya/" target="_blank" rel="noopener noreferrer" className="text-cobalt flex items-center gap-1.5 py-1">
              <LinkedinIcon className="w-4 h-4" /> LinkedIn <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
