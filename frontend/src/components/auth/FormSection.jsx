function FormSection({ title, description, children, className = '' }) {
  return (
    <section className={`space-y-4 ${className}`.trim()}>
      <div>
        <h2 className="text-base font-semibold text-main-text">{title}</h2>
        {description && (
          <p className="mt-1 text-sm leading-5 text-secondary-text">
            {description}
          </p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  )
}

export default FormSection
