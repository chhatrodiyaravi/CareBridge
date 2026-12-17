import { useCallback, useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import toast from 'react-hot-toast'
import ApiState from '../../components/common/ApiState.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Textarea from '../../components/ui/Textarea.jsx'
import { listAdminReviews, moderateReview } from '../../services/reviewService.js'
import { formatDate } from '../../utils/dateFormatting.js'

const pageSize = 20

function AdminReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [pagination, setPagination] = useState({
    page: 1,
    limit: pageSize,
    total: 0,
    totalPages: 0,
  })
  const [moderationNotes, setModerationNotes] = useState({})
  const [processingId, setProcessingId] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const result = await listAdminReviews({ page, limit: pageSize })
      setReviews(result.reviews)
      setPagination(result.pagination)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [page])

  useEffect(() => {
    const timer = window.setTimeout(refresh, 0)
    return () => window.clearTimeout(timer)
  }, [refresh])

  async function handleModeration(review, isVisible) {
    setProcessingId(review.id)
    try {
      await moderateReview(review.id, {
        isVisible,
        moderationNote: moderationNotes[review.id] || '',
      })
      toast.success(isVisible ? 'Review restored.' : 'Review hidden.')
      await refresh()
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setProcessingId('')
    }
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Review moderation"
        description="Review customer feedback and manage its public visibility."
      />
      <ApiState error={error} loading={loading} onRetry={refresh} />
      {!loading && !error && (
        reviews.length ? (
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card as="article" key={review.id}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold text-main-text">
                        {review.volunteer?.name || 'Volunteer'}
                      </h2>
                      <Badge variant={review.isVisible ? 'primary' : 'neutral'}>
                        {review.isVisible ? 'Visible' : 'Hidden'}
                      </Badge>
                      <Badge variant="neutral">
                        <span className="inline-flex items-center gap-1">
                          <Star aria-hidden="true" className="size-3 fill-amber-400 text-amber-500" />
                          {review.rating} / 5
                        </span>
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-secondary-text">
                      From {review.reviewerName || 'CareBridge member'} on{' '}
                      {formatDate(review.createdAt)}
                    </p>
                    {review.requestId && (
                      <p className="mt-1 text-xs text-secondary-text">
                        Request ID: {review.requestId}
                      </p>
                    )}
                  </div>
                </div>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-main-text">
                  {review.comment || 'No written comment.'}
                </p>
                {!review.isVisible && review.moderationNote && (
                  <p className="mt-3 rounded-control bg-background p-3 text-sm text-secondary-text">
                    Moderation note: {review.moderationNote}
                  </p>
                )}
                {!review.isVisible && (
                  <Textarea
                    className="mt-4"
                    label="Moderation note (optional)"
                    maxLength={1000}
                    onChange={(event) =>
                      setModerationNotes((current) => ({
                        ...current,
                        [review.id]: event.target.value,
                      }))
                    }
                    rows={2}
                    value={moderationNotes[review.id] ?? ''}
                  />
                )}
                <div className="mt-4">
                  {review.isVisible ? (
                    <Button
                      disabled={processingId === review.id}
                      loading={processingId === review.id}
                      onClick={() => handleModeration(review, false)}
                      variant="danger"
                    >
                      Hide review
                    </Button>
                  ) : (
                    <Button
                      disabled={processingId === review.id}
                      loading={processingId === review.id}
                      onClick={() => handleModeration(review, true)}
                      variant="outline"
                    >
                      Restore review
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            description="Submitted customer reviews will appear here for moderation."
            icon={Star}
            title="No reviews to moderate"
          />
        )
      )}
      {!loading && !error && (
        <Pagination
          currentPage={pagination.page}
          itemLabel="reviews"
          onPageChange={setPage}
          pageSize={pagination.limit}
          totalItems={pagination.total}
        />
      )}
    </DashboardPageContent>
  )
}

export default AdminReviewsPage
