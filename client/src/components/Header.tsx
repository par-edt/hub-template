export default function Header() {
  return (
    <header className="bg-par-navy shrink-0 z-50">
      <div className="px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-white font-extrabold text-lg tracking-tight">
            Hub<span className="text-par-orange">Template</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          {/* Right-side header actions go here */}
        </div>
      </div>
    </header>
  )
}
