const sizeClasses = {
  sm: 'size-4 border-2',
  md: 'size-6 border-2',
  lg: 'size-8 border-[3px]',
}

function LoadingSpinner({
  size = 'md',
  label = 'Loading',
  className = '',
}) {
  return (
    <span
      role="status"
      className={`inline-flex shrink-0 items-center justify-center ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`animate-spin rounded-full border-current border-r-transparent ${sizeClasses[size]}`}
      />
      <span className="sr-only">{label}</span>
    </span>
  )
}

export default LoadingSpinner
