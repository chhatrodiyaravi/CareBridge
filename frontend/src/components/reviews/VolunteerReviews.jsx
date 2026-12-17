import { useCallback, useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import ApiState from '../common/ApiState.jsx'
import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'
import EmptyState from '../ui/EmptyState.jsx'
import Pagination from '../ui/Pagination.jsx'
import { listVolunteerReviews } from '../../services/reviewService.js'
import { formatDate } from '../../utils/dateFormatting.js'

const pageSize = 5

function VolunteerReviews({ volunteerId }) {
  const [reviews, setReviews] = useState([])
  const [rating, setRating] = useState({
    averageRating: 0,
    totalReviews: 0,
    ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  })
  const [pagination, setPagination] = useState({
    page: 1,
    limit: pageSize,
    total: 0,
    totalPages: 0,
  })
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async (nextPage = 1) => {
    setLoading(true)
    setError('')
    try {
      const result = await listVolunteerReviews(volunteerId, {
        page: nextPage,
        limit: pageSize,
      })
      setReviews(result.reviews)
      setRating(result.rating)
      setPagination(result.pagination)
      setPage(nextPage)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [volunteerId])

  useEffect(() => {
    const timer = window.setTimeout(() => refresh(1), 0)
    return () => window.clearTimeout(timer)
  }, [refresh])

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-main-text">
          Customer reviews
        </h2>
        <p className="mt-1 text-sm text-secondary-text">
          Feedback from completed CareBridge requests.
        </p>
      </div>

      <Card className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="min-w-36">
          <p className="flex items-center gap-2 text-3xl font-semibold text-main-text">
            <Star aria-hidden="true" className="size-7 fill-amber-400 text-amber-500" />
            {rating.averageRating.toFixed(1)}
          </p>
          <p className="mt-1 text-sm text-secondary-text">
            {rating.totalReviews} review{rating.totalReviews === 1 ? '' : 's'}
          </p>
        </div>
        <div className="grid flex-1 gap-2 sm:grid-cols-5">
          {[5, 4, 3, 2, 1].map((stars) => (
            <div className="flex items-center gap-2 text-xs text-secondary-text" key={stars}>
              <span className="w-8">{stars} star</span>
              <div
                aria-label={`${rating.ratingDistribution[stars]} ${stars}-star reviews`}
                className="h-2 flex-1 overflow-hidden rounded-full bg-background"
                role="img"
              >
                <span
                  className="block h-full rounded-full bg-amber-400"
                  style={{
                    width: `${
                      rating.totalReviews
                        ? (rating.ratingDistribution[stars] / rating.totalReviews) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
              <span className="w-5 text-right">
                {rating.ratingDistribution[stars]}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <ApiState error={error} loading={loading} onRetry={() => refresh(page)} />
      {!loading && !error && (
        reviews.length ? (
          <div className="space-y-3">
            {reviews.map((review) => (
              <Card as="article" key={review.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-main-text">
                      {review.reviewerName}
                    </p>
                    <p className="mt-1 text-xs text-secondary-text">
                      {formatDate(review.createdAt)}
                    </p>
                  </div>
                  <Badge variant="neutral">
                    <span className="inline-flex items-center gap-1">
                      <Star aria-hidden="true" className="size-3 fill-amber-400 text-amber-500" />
                      {review.rating} / 5
                    </span>
                  </Badge>
                </div>
                {review.comment && (
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-secondary-text">
                    {review.comment}
                  </p>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            description="There are no visible reviews for this profile yet."
            icon={Star}
            title="No reviews yet"
          />
        )
      )}
      {!loading && !error && (
        <Pagination
          currentPage={pagination.page}
          itemLabel="reviews"
          onPageChange={refresh}
          pageSize={pagination.limit}
          totalItems={pagination.total}
        />
      )}
    </section>
  )
}

export default VolunteerReviews
