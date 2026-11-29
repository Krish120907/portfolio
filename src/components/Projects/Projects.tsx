import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProjectCarousel from './ProjectCarousel'
import RepoCard from './RepoCard'
import { useGitHubRepos } from '../../hooks/useGitHubRepos'
import { ArrowUpRight, Radio } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { repos, loading } = useGitHubRepos()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
        }
      )
      gsap.fromTo(
        '.carousel-wrap',
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.carousel-wrap', start: 'top 75%' },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!loading && repos.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.grid-card-item',
          { opacity: 0, y: 30, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'back.out(1.2)',
            scrollTrigger: { trigger: '.repo-grid-container', start: 'top 80%' },
          }
        )
      }, containerRef)
      return () => ctx.revert()
    }
  }, [loading, repos])

  return (
    <section
      id="projects"
      ref={containerRef}
      className="py-20 sm:py-28 px-4 sm:px-10 border-b border-border relative overflow-hidden"
    >
      <div className="absolute top-6 right-0 watermark-text opacity-30 select-none">
        PROJECTS
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Left-Aligned Header */}
        <div className="projects-header max-w-2xl mb-14 text-left">
          <div className="flex items-center gap-3 font-mono text-xs text-rust mb-3">
            <span className="w-8 h-px bg-rust" />
            <span className="tracking-widest uppercase font-semibold">Engineered Work</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-txt-primary tracking-tight">
            Codebase & Deployments.
          </h2>
          <p className="text-txt-secondary text-base mt-4">
            Curated featured initiatives paired with an automated live sync from GitHub repositories.
          </p>
        </div>

        {/* Carousel for Pinned Work */}
        <div className="carousel-wrap mb-20">
          <ProjectCarousel />
        </div>

        {/* Secondary Dynamic Repos Grid */}
        <div className="repo-grid-container">
          <div className="flex items-center justify-between pb-4 mb-8 border-b border-border">
            <div className="flex items-center gap-2.5 font-mono text-xs text-txt-secondary">
              <Radio className="w-4 h-4 text-sage animate-pulse" />
              <span>Live GitHub Repositories</span>
            </div>
            <a
              href="https://github.com/Krish120907?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-rust hover:text-clay tracking-wider flex items-center gap-1.5 transition-transform hover:translate-x-1"
            >
              Browse all on GitHub
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-52 bg-panel border border-border rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {repos.map((repo) => (
                <div key={repo.id} className="grid-card-item">
                  <RepoCard repo={repo} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
