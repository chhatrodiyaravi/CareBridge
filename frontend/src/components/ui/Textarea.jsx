import { useId } from 'react'
import FieldWrapper from './FieldWrapper.jsx'

const controlClasses =
  'min-h-28 w-full resize-y rounded-control border bg-white px-3 py-2.5 text-sm text-main-text placeholder:text-secondary-text transition duration-150 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-background disabled:opacity-70'

function Textarea({
  id,
  label,
  hint,
  error,
  required = false,
  className = '',
  wrapperClassName = '',
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...textareaProps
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
        <textarea
          {...textareaProps}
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

export default Textarea
