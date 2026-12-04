import { Moon, Sun } from 'lucide-react'

function ThemeToggle({ theme, onChange }) {
  return (
    <div
      aria-label="Color theme"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-1 rounded-full border border-border bg-white p-1 text-main-text shadow-popover"
      role="group"
    >
      <button
        aria-pressed={theme === 'light'}
        className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          theme === 'light'
            ? 'bg-primary/10 text-primary-dark'
            : 'text-secondary-text hover:text-main-text'
        }`}
        onClick={() => onChange('light')}
        title="Use light mode"
        type="button"
      >
        <Sun aria-hidden="true" size={17} />
        <span>Light</span>
      </button>
      <button
        aria-pressed={theme === 'dark'}
        className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          theme === 'dark'
            ? 'bg-primary/10 text-primary-dark'
            : 'text-secondary-text hover:text-main-text'
        }`}
        onClick={() => onChange('dark')}
        title="Use dark mode"
        type="button"
      >
        <Moon aria-hidden="true" size={17} />
        <span>Dark</span>
      </button>
    </div>
  )
}

export default ThemeToggle
