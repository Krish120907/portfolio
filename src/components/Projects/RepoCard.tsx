import type { GitHubRepo } from '../../hooks/useGitHubRepos'
import { ArrowUpRight, Star, GitFork, FolderGit2 } from 'lucide-react'

interface RepoCardProps {
  repo: GitHubRepo
}

const SOLID_LANG_MAP: Record<string, { bg: string; text: string }> = {
  Python: { bg: '#2b3848', text: '#89b4fa' },
  TypeScript: { bg: '#233246', text: '#74c7ec' },
  JavaScript: { bg: '#3a3523', text: '#f9e2af' },
  Java: { bg: '#3c2824', text: '#fab387' },
  'C++': { bg: '#253549', text: '#89dceb' },
  Kotlin: { bg: '#372b43', text: '#cba6f7' },
  HTML: { bg: '#3f2824', text: '#eba0ac' },
  CSS: { bg: '#223547', text: '#b4befe' },
  Shell: { bg: '#28382c', text: '#a6e3a1' },
}

export default function RepoCard({ repo }: RepoCardProps) {
  const langConfig = repo.language ? (SOLID_LANG_MAP[repo.language] ?? { bg: '#2a2e39', text: '#f1f2f6' }) : null

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="matte-panel matte-panel-interactive p-6 flex flex-col justify-between text-left group min-h-[220px]"
    >
      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-txt-muted group-hover:text-rust group-hover:bg-rust/10 transition-colors">
              <FolderGit2 className="w-4 h-4 flex-shrink-0" />
            </div>
            <h4 className="font-display font-bold text-lg text-txt-primary group-hover:text-rust transition-colors tracking-tight line-clamp-1">
              {repo.name}
            </h4>
          </div>
          <ArrowUpRight className="w-4 h-4 text-txt-muted group-hover:text-txt-primary transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
        </div>

        {/* Description */}
        <p className="text-txt-secondary text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
          {repo.description || 'Public repository available on GitHub under @krish120907.'}
        </p>
      </div>

      {/* Meta Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-border font-mono text-xs">
        {langConfig && (
          <span
            className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider"
            style={{ backgroundColor: langConfig.bg, color: langConfig.text }}
          >
            {repo.language}
          </span>
        )}
        {!langConfig && <span className="text-txt-muted text-[10px] px-2 py-0.5 rounded-full bg-surface">Repo</span>}

        <div className="flex items-center gap-3 text-txt-muted text-xs">
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1 text-ochre font-semibold">
              <Star className="w-3.5 h-3.5 fill-ochre" />
              {repo.stargazers_count}
            </span>
          )}
          {repo.forks_count > 0 && (
            <span className="flex items-center gap-1">
              <GitFork className="w-3.5 h-3.5" />
              {repo.forks_count}
            </span>
          )}
        </div>
      </div>
    </a>
  )
}
