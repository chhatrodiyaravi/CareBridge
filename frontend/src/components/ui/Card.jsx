const paddingClasses = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
}

function Card({
  as = 'div',
  padding = 'md',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const Component = as
  const classes = [
    'rounded-card border border-border bg-white shadow-card transition-[transform,box-shadow,border-color] duration-200 hover:scale-[1.01] hover:shadow-md focus-within:scale-[1.01] focus-within:shadow-md',
    paddingClasses[padding],
    interactive &&
      'hover:-translate-y-0.5 hover:border-primary/20',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Component {...props} className={classes}>
      {children}
    </Component>
  )
}

export default Card
