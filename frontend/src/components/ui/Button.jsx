import LoadingSpinner from './LoadingSpinner.jsx'

const variantClasses = {
  primary:
    'bg-primary text-white shadow-sm hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md active:translate-y-0',
  secondary:
    'bg-soft-green text-secondary hover:-translate-y-0.5 hover:bg-soft-green/80 active:translate-y-0',
  outline:
    'border border-border bg-white text-main-text shadow-sm hover:-translate-y-0.5 hover:bg-background hover:shadow-md active:translate-y-0',
  danger:
    'bg-red-700 text-white shadow-sm hover:-translate-y-0.5 hover:bg-red-800 hover:shadow-md active:translate-y-0',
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
    'inline-flex items-center justify-center gap-2 rounded-control font-medium transition duration-200 ease-out',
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
