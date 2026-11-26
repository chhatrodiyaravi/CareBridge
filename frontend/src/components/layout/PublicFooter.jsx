function PublicFooter({ id, children, className = '' }) {
  return (
    <footer
      id={id}
      className={`border-t border-border bg-white ${className}`.trim()}
    >
      {children && (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          {children}
        </div>
      )}
      <div className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-secondary-text sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} CareBridge
            <span className="hidden sm:inline">
              {' '}
              · Support starts in your community.
            </span>
          </p>
          <p>Neighbors helping neighbors.</p>
        </div>
      </div>
    </footer>
  )
}

export default PublicFooter
