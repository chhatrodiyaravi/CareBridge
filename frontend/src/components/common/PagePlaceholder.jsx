function PagePlaceholder({ title }) {
  return (
    <section className="p-6">
      <h1 className="text-xl font-semibold text-main-text">{title}</h1>
      <p className="mt-2 text-sm text-secondary-text">Page placeholder</p>
    </section>
  )
}

export default PagePlaceholder
