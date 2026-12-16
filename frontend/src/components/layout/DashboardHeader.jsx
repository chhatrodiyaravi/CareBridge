import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Avatar from '../ui/Avatar.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'

function DashboardHeader({
  title,
  description,
  breadcrumbs = [],
  actions,
  profile,
  className = '',
}) {
  const { theme, onChange } = useTheme()

  return (
    <header
      className={`flex flex-col gap-4 border-b border-border bg-white px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 ${className}`.trim()}
    >
      <div className="min-w-0">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-2">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-secondary-text">
              {breadcrumbs.map((breadcrumb, index) => {
                const isCurrent = index === breadcrumbs.length - 1

                return (
                  <li
                    key={`${breadcrumb.label}-${index}`}
                    className="inline-flex items-center gap-1"
                  >
                    {index > 0 && (
                      <ChevronRight size={15} aria-hidden="true" />
                    )}
                    {breadcrumb.to && !isCurrent ? (
                      <Link
                        to={breadcrumb.to}
                        className="rounded-sm hover:text-primary"
                      >
                        {breadcrumb.label}
                      </Link>
                    ) : (
                      <span aria-current={isCurrent ? 'page' : undefined}>
                        {breadcrumb.label}
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          </nav>
        )}
        <h1 className="text-2xl font-semibold leading-tight tracking-tight text-main-text sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm leading-6 text-secondary-text">{description}</p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <ThemeToggle
          onChange={onChange}
          theme={theme}
        />
        {actions}
        {profile && (
          <div className="flex items-center gap-2 border-l border-border pl-3">
            <Avatar
              name={profile.name}
              src={profile.avatarUrl}
              size="sm"
            />
            {profile.name && (
              <span className="max-w-40 truncate text-sm font-medium text-main-text">
                {profile.name}
              </span>
            )}
          </div>
        )}
      </div>
    </header>
  )
}

export default DashboardHeader
