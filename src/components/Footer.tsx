export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-[#ffffff08] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-text-muted text-sm">
          <span className="font-mono font-bold gradient-text text-base">KM</span>
          <span>·</span>
          <span>© {year} Krish Maurya</span>
        </div>
        <p className="text-text-muted text-sm">
          Built with <span className="text-accent-indigo">React</span> + <span className="text-accent-cyan">GSAP</span> + <span className="text-accent-amber">♥</span>
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/Krish120907" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-indigo transition-colors text-sm font-medium">GitHub</a>
          <a href="https://www.linkedin.com/in/krish-satyprakash-maurya/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-cyan transition-colors text-sm font-medium">LinkedIn</a>
          <a href="https://mail.google.com/mail/?view=cm&to=krishmaurya7156@gmail.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-amber transition-colors text-sm font-medium">Email</a>
        </div>
      </div>
    </footer>
  )
}
