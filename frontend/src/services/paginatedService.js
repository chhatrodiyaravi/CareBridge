export async function listAllPages(fetchPage, key, filters = {}) {
  const firstPage = await fetchPage({ ...filters, page: 1, limit: 100 })
  const pagination = firstPage.pagination || { totalPages: 1 }
  const remainingPages = Array.from(
    { length: Math.max(0, pagination.totalPages - 1) },
    (_, index) => index + 2,
  )
  const pages = await Promise.all(
    remainingPages.map((page) =>
      fetchPage({ ...filters, page, limit: 100 }),
    ),
  )

  return {
    items: [firstPage[key] || [], ...pages.map((page) => page[key] || [])].flat(),
    pagination,
  }
}
