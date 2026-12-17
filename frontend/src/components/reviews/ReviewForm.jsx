import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import toast from 'react-hot-toast'
import ApiState from '../common/ApiState.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import Textarea from '../ui/Textarea.jsx'
import { createReview, listMyReviews, updateReview } from '../../services/reviewService.js'

function ReviewForm({ requestId, onSaved }) {
  const [review, setReview] = useState(null)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true
    listMyReviews({ requestId })
      .then(({ reviews }) => {
        if (!active) return
        const existing = reviews[0] || null
        setReview(existing)
        if (existing) {
          setRating(existing.rating)
          setComment(existing.comment || '')
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [requestId])

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const values = { rating, comment: comment.trim() }
      const saved = review
        ? await updateReview(review.id, values)
        : await createReview({ requestId, ...values })
      setReview(saved)
      await onSaved?.()
      toast.success(review ? 'Your review has been updated.' : 'Thank you for your review.')
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <h3 className="text-base font-semibold text-main-text">
        {review ? 'Edit your review' : 'Review your volunteer'}
      </h3>
      <p className="mt-1 text-sm leading-6 text-secondary-text">
        Your feedback helps CareBridge volunteers improve their community support.
      </p>
      {loading || error ? (
        <ApiState
          className="mt-4"
          error={error}
          loading={loading}
          onRetry={() => {
            setLoading(true)
            setError('')
            listMyReviews({ requestId })
              .then(({ reviews }) => {
                const existing = reviews[0] || null
                setReview(existing)
                if (existing) {
                  setRating(existing.rating)
                  setComment(existing.comment || '')
                }
              })
              .catch((requestError) => setError(requestError.message))
              .finally(() => setLoading(false))
          }}
        />
      ) : (
        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          {review && !review.isVisible && (
            <p className="rounded-control border border-border bg-background p-3 text-sm text-secondary-text">
              Your review is currently hidden by an administrator. You can still edit it.
            </p>
          )}
          <fieldset>
            <legend className="text-sm font-medium text-main-text">
              Rating
            </legend>
            <div className="mt-2 flex gap-1" role="group" aria-label="Rating from 1 to 5 stars">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  aria-label={`${value} star${value === 1 ? '' : 's'}`}
                  aria-pressed={rating === value}
                  className="rounded-control p-1 text-amber-500 focus-visible:outline-2 focus-visible:outline-primary"
                  key={value}
                  onClick={() => setRating(value)}
                  type="button"
                >
                  <Star
                    aria-hidden="true"
                    className="size-7"
                    fill={rating >= value ? 'currentColor' : 'none'}
                  />
                </button>
              ))}
            </div>
          </fieldset>
          <Textarea
            label="Comment (optional)"
            maxLength={2000}
            onChange={(event) => setComment(event.target.value)}
            rows={4}
            value={comment}
          />
          <Button disabled={saving} loading={saving} type="submit">
            {review ? 'Save review' : 'Submit review'}
          </Button>
        </form>
      )}
    </Card>
  )
}

export default ReviewForm
