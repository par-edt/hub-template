export default function MainPanel() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-extrabold text-par-navy mb-1">Dashboard</h1>
        <p className="text-par-text/50 text-sm mb-8">Welcome to Hub Template.</p>

        {/* Dashboard content goes here */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-par-light-purple p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-par-text/40 mb-1">Metric A</p>
            <p className="text-2xl font-extrabold text-par-navy">—</p>
          </div>
          <div className="bg-white rounded-xl border border-par-light-purple p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-par-text/40 mb-1">Metric B</p>
            <p className="text-2xl font-extrabold text-par-navy">—</p>
          </div>
          <div className="bg-white rounded-xl border border-par-light-purple p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-par-text/40 mb-1">Metric C</p>
            <p className="text-2xl font-extrabold text-par-navy">—</p>
          </div>
        </div>
      </div>
    </div>
  )
}
