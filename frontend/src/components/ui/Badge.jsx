const variantClasses = {
  neutral: 'bg-background text-secondary-text',
  primary: 'bg-soft-green text-primary-dark',
  success: 'bg-soft-green text-primary-dark',
  warning: 'bg-accent/20 text-main-text',
  danger: 'bg-red-50 text-red-800',
  outline: 'border border-border bg-white text-main-text',
}

function Badge({ variant = 'neutral', className = '', children, ...props }) {
  const classes = [
    'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium leading-4',
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span {...props} className={classes}>
      {children}
    </span>
  )
}

export default Badge
