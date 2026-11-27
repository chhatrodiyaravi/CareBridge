function PasswordStrengthIndicator({ password }) {
  const checks = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ]
  const score = checks.filter(Boolean).length
  const strengthLabels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColors = [
    'bg-border',
    'bg-red-700',
    'bg-accent',
    'bg-primary',
    'bg-primary-dark',
  ]
  const label = password ? strengthLabels[score] : 'Enter a password'

  return (
    <div aria-live="polite" className="space-y-1.5">
      <div
        aria-label={`Password strength: ${label}`}
        className="flex gap-1"
        role="img"
      >
        {checks.map((_, index) => (
          <span
            aria-hidden="true"
            className={`h-1 flex-1 rounded-full ${
              index < score ? strengthColors[score] : 'bg-border'
            }`}
            key={index}
          />
        ))}
      </div>
      <p className="text-xs text-secondary-text">
        Password strength: {label}. This is a visual guide; only the 8-character
        minimum is validated.
      </p>
    </div>
  )
}

export default PasswordStrengthIndicator
