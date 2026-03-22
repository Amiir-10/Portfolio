export function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-8">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <span className="font-mono text-xs text-white/20">AM</span>
        <span className="font-mono text-xs text-white/15">
          {new Date().getFullYear()} &middot; Built with Next.js
        </span>
      </div>
    </footer>
  )
}
