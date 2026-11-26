import LoadingSpinner from './LoadingSpinner.jsx'

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  secondary: 'bg-soft-green text-primary-dark hover:bg-soft-green/80',
  outline: 'border border-border bg-white text-main-text hover:bg-background',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}

const sizeClasses = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-10 px-4 text-sm',
  lg: 'min-h-12 px-5 text-base',
}

function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  loadingLabel = 'Loading',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const Component = as
  const isButton = as === 'button'
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-colors duration-150',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    'disabled:pointer-events-none disabled:opacity-60',
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Component
      {...props}
      type={isButton ? type : undefined}
      className={classes}
      disabled={isButton ? disabled || loading : undefined}
      aria-disabled={!isButton && (disabled || loading) ? true : undefined}
      aria-busy={loading || undefined}
    >
      {loading && <LoadingSpinner size="sm" label={loadingLabel} />}
      {children}
    </Component>
  )
}

export default Button
