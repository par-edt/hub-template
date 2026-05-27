import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', path: '/' },
  // Add nav items here
]

export default function Sidebar() {
  return (
    <nav className="w-52 shrink-0 bg-white border-r border-par-light-purple flex flex-col overflow-y-auto">
      <div className="p-3 flex flex-col gap-1">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-par-light-purple text-par-purple'
                  : 'text-par-text/70 hover:bg-par-light-purple/50 hover:text-par-navy'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
