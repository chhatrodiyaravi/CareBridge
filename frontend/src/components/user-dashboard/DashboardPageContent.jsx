function DashboardPageContent({ children, className = '' }) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl space-y-7 px-4 py-6 sm:px-6 sm:py-7 lg:px-8 ${className}`.trim()}
    >
      {children}
    </div>
  )
}

export default DashboardPageContent
