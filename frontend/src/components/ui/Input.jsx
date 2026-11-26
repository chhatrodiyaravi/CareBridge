import { useId } from 'react'
import FieldWrapper from './FieldWrapper.jsx'

const controlClasses =
  'min-h-11 w-full rounded-control border bg-white px-3 text-sm text-main-text placeholder:text-secondary-text focus:border-primary disabled:cursor-not-allowed disabled:bg-background disabled:opacity-70'

function Input({
  id,
  label,
  hint,
  error,
  required = false,
  className = '',
  wrapperClassName = '',
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...inputProps
}) {
  const generatedId = useId()
  const controlId = id || generatedId
  const describedBy =
    [
      ariaDescribedBy,
      hint && `${controlId}-hint`,
      error && `${controlId}-error`,
    ]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div className={wrapperClassName}>
      <FieldWrapper
        id={controlId}
        label={label}
        required={required}
        hint={hint}
        error={error}
      >
        <input
          {...inputProps}
          id={controlId}
          required={required}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={describedBy}
          className={`${controlClasses} ${
            error ? 'border-red-700' : 'border-border'
          } ${className}`.trim()}
        />
      </FieldWrapper>
    </div>
  )
}

export default Input
