import { useState } from 'react'

const sizeClasses = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
  xl: 'size-16 text-lg',
}

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.slice(0, 1).toUpperCase())
    .join('')
}

function Avatar({
  name = '',
  src,
  alt,
  initials,
  size = 'md',
  className = '',
  ...props
}) {
  const [failedSource, setFailedSource] = useState('')
  const classes = [
    'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-soft-green font-semibold text-primary-dark',
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (src && failedSource !== src) {
    return (
      <img
        {...props}
        src={src}
        alt={alt ?? (name ? `${name} avatar` : 'User avatar')}
        loading="lazy"
        decoding="async"
        onError={() => setFailedSource(src)}
        className={classes}
      />
    )
  }

  return (
    <span
      {...props}
      role="img"
      aria-label={alt ?? (name || 'User avatar')}
      className={classes}
    >
      {initials || getInitials(name) || '?'}
    </span>
  )
}

export default Avatar
