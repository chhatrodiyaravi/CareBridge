import { useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from './Button.jsx'

function Pagination({
  currentPage,
  pageSize,
  totalItems,
  itemLabel,
  onPageChange,
}) {
  const totalPages = Math.ceil(totalItems / pageSize)
  const safePage =
    totalPages > 0 ? Math.min(Math.max(currentPage, 1), totalPages) : 1

  useEffect(() => {
    if (currentPage !== safePage) {
      onPageChange(safePage)
    }
  }, [currentPage, onPageChange, safePage])

  if (totalPages < 2) {
    return null
  }
  const visiblePages = [
    ...new Set([
      1,
      Math.max(2, safePage - 1),
      safePage,
      Math.min(totalPages - 1, safePage + 1),
      totalPages,
    ]),
  ].sort((first, second) => first - second)
  const pageItems = visiblePages.reduce((items, page, index) => {
    if (index > 0 && page - visiblePages[index - 1] > 1) {
      items.push('ellipsis')
    }
    items.push(page)
    return items
  }, [])

  return (
    <nav
      aria-label={`Pagination for ${itemLabel}`}
      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <p aria-live="polite" className="text-sm text-secondary-text">
        Showing{' '}
        <span className="font-medium text-main-text">
          {(safePage - 1) * pageSize + 1}-
          {Math.min(safePage * pageSize, totalItems)}
        </span>{' '}
        of{' '}
        <span className="font-medium text-main-text">{totalItems}</span> {itemLabel}
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          aria-label="Go to previous page"
          disabled={safePage === 1}
          onClick={() => onPageChange(safePage - 1)}
          size="sm"
          variant="outline"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
          <span className="hidden sm:inline">Previous</span>
        </Button>
        {pageItems.map((page, index) =>
          page === 'ellipsis' ? (
            <span
              aria-hidden="true"
              className="px-1 text-sm text-secondary-text"
              key={`ellipsis-${index}`}
            >
              ...
            </span>
          ) : (
            <Button
              aria-current={page === safePage ? 'page' : undefined}
              aria-label={`Go to page ${page}`}
              className="min-w-9 px-2"
              key={page}
              onClick={() => onPageChange(page)}
              size="sm"
              variant={page === safePage ? 'primary' : 'outline'}
            >
              {page}
            </Button>
          ),
        )}
        <Button
          aria-label="Go to next page"
          disabled={safePage === totalPages}
          onClick={() => onPageChange(safePage + 1)}
          size="sm"
          variant="outline"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </nav>
  )
}

export default Pagination
