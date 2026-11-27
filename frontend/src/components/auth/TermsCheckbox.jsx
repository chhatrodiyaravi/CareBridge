function TermsCheckbox({
  id,
  checked,
  onChange,
  error,
  disabled = false,
}) {
  const errorId = `${id}-error`

  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          checked={checked}
          className="mt-1 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          disabled={disabled}
          id={id}
          name="acceptTerms"
          onChange={onChange}
          required
          type="checkbox"
        />
        <label className="text-sm leading-6 text-main-text" htmlFor={id}>
          I accept the Terms and Privacy Policy.
        </label>
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-700" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default TermsCheckbox
