export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 sm:px-10 bg-canvas border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
        <div>
          <span className="font-display font-extrabold text-xl text-txt-primary tracking-tight block">
            KRISH MAURYA
          </span>
          <span className="font-mono text-xs text-txt-muted mt-1 block">
            COMPUTER ENGINEERING // LINUX & OPEN SOURCE ENTHUSIAST
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-txt-secondary">
          <a
            href="https://github.com/Krish120907"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rust transition-colors"
          >
            GITHUB ↗
          </a>
          <a
            href="https://www.linkedin.com/in/krish-satyprakash-maurya/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rust transition-colors"
          >
            LINKEDIN ↗
          </a>
          <a
            href="#hero"
            className="hover:text-txt-primary transition-colors text-txt-muted"
          >
            [BACK TO TOP ↑]
          </a>
        </div>

        <div className="font-mono text-xs text-txt-muted">
          <span>© {currentYear} // ALL RIGHTS RESERVED</span>
        </div>
      </div>
    </footer>
  )
}
