function FieldWrapper({ id, label, required, hint, error, children }) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-main-text"
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-1 text-red-700">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-secondary-text">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default FieldWrapper
