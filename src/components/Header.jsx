export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      <nav
        aria-label="Editorial navigation"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#projects"
          className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-xs"
        >
          STRATEGY
        </a>

        <a
          href="#about"
          className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-xs"
        >
          CREATIVITY
        </a>

        <a
          href="#contact"
          className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-xs"
        >
          IDENTITY
        </a>
      </nav>
    </header>
  )
}
