import type { GitHubRepo } from '../../hooks/useGitHubRepos'

interface RepoCardProps {
  repo: GitHubRepo
}

const LANG_COLORS: Record<string, string> = {
  Python: '#3776AB',
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  Java: '#ED8B00',
  'C++': '#00599C',
  Kotlin: '#7F52FF',
  HTML: '#E34F26',
  CSS: '#1572B6',
  Shell: '#89E051',
  Go: '#00ADD8',
}

export default function RepoCard({ repo }: RepoCardProps) {
  const langColor = repo.language ? (LANG_COLORS[repo.language] ?? '#6c63ff') : '#6c63ff'

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col p-5 rounded-xl bg-elevated border border-[#ffffff0a] hover:border-[#6c63ff33] transition-all duration-300 card-glow"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-text-muted flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          <span className="font-semibold text-text-primary text-sm group-hover:text-accent-indigo transition-colors truncate max-w-[140px]">
            {repo.name}
          </span>
        </div>
        <svg className="w-4 h-4 text-text-muted group-hover:text-accent-indigo transition-colors flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </div>

      {/* Description */}
      <p className="text-text-muted text-xs leading-relaxed flex-1 mb-4 line-clamp-2">
        {repo.description || 'No description provided.'}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-text-muted">
        <div className="flex items-center gap-3">
          {repo.language && (
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: langColor }} />
              <span>{repo.language}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          {repo.stargazers_count > 0 && (
            <div className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              {repo.stargazers_count}
            </div>
          )}
          {repo.forks_count > 0 && (
            <div className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v9m0 0a3 3 0 100 6 3 3 0 000-6zm0 0h12M18 3v3m0 0a3 3 0 100 6 3 3 0 000-6zm0 0V3" />
              </svg>
              {repo.forks_count}
            </div>
          )}
        </div>
      </div>
    </a>
  )
}
