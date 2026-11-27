import { HeartHandshake } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

function DashboardSidebar({
  items = [],
  brandHref = '/',
  footer,
  onNavigate,
  className = '',
}) {
  return (
    <aside
      aria-label="Dashboard sidebar"
      className={`w-full border-b border-border bg-white md:flex md:min-h-screen md:w-64 md:shrink-0 md:flex-col md:border-b-0 md:border-r ${className}`.trim()}
    >
      <div className="flex items-center px-4 py-4 md:px-5">
        <Link
          to={brandHref}
          className="inline-flex items-center gap-2.5 rounded-control text-main-text"
        >
          <span className="inline-flex size-9 items-center justify-center rounded-control bg-soft-green text-primary">
            <HeartHandshake size={19} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight">CareBridge</span>
        </Link>
      </div>
      <nav aria-label="Dashboard navigation" className="px-3 pb-3 md:px-4">
        <ul className="flex gap-1 overflow-x-auto md:flex-col">
          {items.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  [
                    'flex min-h-10 shrink-0 items-center gap-3 rounded-control px-3 py-2 text-sm font-medium transition-colors',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                    isActive
                      ? 'bg-soft-green text-primary-dark'
                      : 'text-secondary-text hover:bg-background hover:text-main-text',
                  ].join(' ')
                }
                onClick={onNavigate}
              >
                {Icon && <Icon size={18} aria-hidden="true" />}
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {footer && (
        <div className="hidden border-t border-border p-4 md:mt-auto md:block">
          {footer}
        </div>
      )}
    </aside>
  )
}

export default DashboardSidebar
