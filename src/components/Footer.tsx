export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-10 sm:py-12 px-4 sm:px-10 bg-canvas/85 backdrop-blur-md border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
        <div>
          <span className="font-display font-extrabold text-xl text-txt-primary tracking-tight block">
            Krish Maurya
          </span>
          <span className="font-mono text-xs text-txt-muted mt-1 block">
            Computer Engineering • Linux & Open Source Enthusiast
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-txt-secondary">
          <a
            href="https://github.com/Krish120907"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rust transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/krish-satyprakash-maurya/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rust transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#hero"
            className="hover:text-txt-primary transition-colors text-txt-muted px-3 py-1 bg-panel border border-border rounded-full"
          >
            Back to top ↑
          </a>
        </div>

        <div className="font-mono text-xs text-txt-muted">
          <span>© {currentYear} • All rights reserved</span>
        </div>
      </div>
    </footer>
  )
}
