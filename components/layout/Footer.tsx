export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <span className="font-mono text-xs text-[var(--text-tertiary)]">AM</span>
        <span className="font-mono text-xs text-[var(--text-tertiary)]">
          {new Date().getFullYear()} &middot; Built with Next.js
        </span>
      </div>
    </footer>
  )
}
