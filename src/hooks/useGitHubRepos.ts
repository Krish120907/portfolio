import { useState, useEffect } from 'react'

export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  topics: string[]
  updated_at: string
}

const PINNED_NAMES = ['ChalSmooth', 'Big-O']

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('https://api.github.com/users/Krish120907/repos?sort=updated&per_page=20')
      .then((r) => {
        if (!r.ok) throw new Error('GitHub API error')
        return r.json()
      })
      .then((data: GitHubRepo[]) => {
        const filtered = data.filter(
          (r) => !PINNED_NAMES.includes(r.name) && !r.name.startsWith('.')
        )
        setRepos(filtered)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return { repos, loading, error }
}
