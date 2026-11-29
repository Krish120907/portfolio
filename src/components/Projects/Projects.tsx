import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProjectCarousel from './ProjectCarousel'
import RepoCard from './RepoCard'
import { useGitHubRepos } from '../../hooks/useGitHubRepos'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const { repos, loading } = useGitHubRepos()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        carouselRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: carouselRef.current, start: 'top 80%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!loading && repos.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.repo-card',
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
          }
        )
      }, sectionRef)
      return () => ctx.revert()
    }
  }, [loading, repos])

  return (
    <section id="projects" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="text-accent-indigo font-mono text-sm font-medium">03. projects</span>
          <h2 className="text-4xl sm:text-5xl font-black text-text-primary mt-2">
            What I've Built
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-indigo to-accent-amber mx-auto mt-4 rounded-full" />
        </div>

        {/* Featured carousel */}
        <div className="mb-6">
          <h3 className="text-text-muted font-mono text-sm mb-6 flex items-center gap-2">
            <span className="w-6 h-px bg-accent-indigo" />
            Featured Projects
          </h3>
        </div>
        <div ref={carouselRef} style={{ opacity: 0 }}>
          <ProjectCarousel />
        </div>

        {/* All repos grid */}
        <div className="mt-24">
          <h3 className="text-text-muted font-mono text-sm mb-6 flex items-center gap-2">
            <span className="w-6 h-px bg-accent-cyan" />
            More on GitHub
          </h3>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-36 rounded-xl bg-elevated border border-[#ffffff0a] animate-pulse" />
              ))}
            </div>
          ) : (
            <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map((repo) => (
                <div key={repo.id} className="repo-card" style={{ opacity: 0 }}>
                  <RepoCard repo={repo} />
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <a
              href="https://github.com/Krish120907?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#6c63ff33] text-text-muted hover:text-text-primary hover:border-accent-indigo transition-all duration-200 text-sm font-medium"
            >
              View all repositories
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
