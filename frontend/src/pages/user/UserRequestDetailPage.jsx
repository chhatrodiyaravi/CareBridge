import { createElement, useState } from 'react'
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  MessageSquareText,
  Phone,
  UserRound,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { Link, useParams } from 'react-router-dom'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import RequestStatusBadge from '../../components/user-dashboard/RequestStatusBadge.jsx'
import RequestTimeline from '../../components/user-dashboard/RequestTimeline.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Modal from '../../components/ui/Modal.jsx'
import Textarea from '../../components/ui/Textarea.jsx'
import { formatDate } from '../../utils/dateFormatting.js'
import ReviewForm from '../../components/reviews/ReviewForm.jsx'

function DetailItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      {createElement(icon, {
        'aria-hidden': true,
        className: 'mt-0.5 h-4 w-4 shrink-0 text-secondary-text',
      })}
      <div>
        <dt className="text-xs text-secondary-text">{label}</dt>
        <dd className="mt-0.5 text-sm font-medium text-main-text">{value}</dd>
      </div>
    </div>
  )
}

function UserRequestDetailPage() {
  const { requestId } = useParams()
  const { requests, cancelRequest, loading, error, refresh } = useUserDemo()
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const [cancellationReason, setCancellationReason] = useState('')
  const request = requests.find((item) => item.id === requestId)

  if (loading || error) {
    return (
      <DashboardPageContent className="max-w-3xl">
        <ApiState error={error} loading={loading} onRetry={refresh} />
      </DashboardPageContent>
    )
  }

  if (!request) {
    return (
      <DashboardPageContent className="max-w-3xl">
        <Card className="text-center" padding="lg">
          <h2 className="text-lg font-semibold text-main-text">
            Request not found
          </h2>
          <p className="mt-2 text-sm text-secondary-text">
            This request may have been removed or may not belong to your account.
          </p>
          <Button
            as={Link}
            className="mt-5"
            to="/user/requests"
            variant="outline"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to My Requests
          </Button>
        </Card>
      </DashboardPageContent>
    )
  }

  async function handleCancelRequest() {
    if (cancellationReason.trim().length < 5) {
      toast.error('Enter a cancellation reason of at least 5 characters.')
      return
    }
    setIsCancelling(true)
    try {
      await cancelRequest(request.id, cancellationReason.trim())
      setCancelDialogOpen(false)
      setCancellationReason('')
      toast.success('Your request has been cancelled.')
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setIsCancelling(false)
    }
  }

  return (
    <DashboardPageContent>
      <Button
        as={Link}
        className="w-fit"
        to="/user/requests"
        variant="outline"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to My Requests
      </Button>

      <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
        <div className="space-y-6">
          <Card>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <p className="text-sm font-medium text-secondary-text">
                  {request.id}
                </p>
                <h2 className="mt-1 text-xl font-semibold text-main-text sm:text-2xl">
                  {request.title}
                </h2>
                <p className="mt-2 text-sm text-secondary-text">
                  {request.category}
                </p>
              </div>
              <RequestStatusBadge status={request.status} />
            </div>

            <dl className="mt-6 grid gap-5 border-t border-border pt-5 sm:grid-cols-2">
              <DetailItem
                icon={CalendarDays}
                label="Preferred Date"
                value={formatDate(request.preferredDate)}
              />
              <DetailItem
                icon={Clock3}
                label="Preferred Time"
                value={request.preferredTime || 'Not specified'}
              />
              <DetailItem
                icon={MapPin}
                label="Assistance Location"
                value={`${request.city}, ${request.state} ${request.pinCode}`}
              />
              <DetailItem
                icon={CalendarDays}
                label="Submitted On"
                value={formatDate(request.submissionDate)}
              />
            </dl>

            <div className="mt-6 border-t border-border pt-5">
              <div className="flex items-center gap-2">
                <MessageSquareText
                  aria-hidden="true"
                  className="h-4 w-4 text-secondary-text"
                />
                <h3 className="text-sm font-semibold text-main-text">
                  Request Description
                </h3>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-secondary-text">
                {request.description}
              </p>
            </div>

            {['Pending', 'Accepted'].includes(request.status) && (
              <div className="mt-6 border-t border-border pt-5">
                <Button
                  onClick={() => setCancelDialogOpen(true)}
                  variant="danger"
                >
                  Cancel Request
                </Button>
                <p className="mt-2 text-xs text-secondary-text">
                  Pending and accepted requests can be cancelled.
                </p>
              </div>
            )}
          </Card>
          <Card>
            <h3 className="text-base font-semibold text-main-text">
              Assistance Location
            </h3>
            <p className="mt-1 text-sm text-secondary-text">
              This is the location provided with your service request.
            </p>
            <div className="mt-4 flex items-start gap-3 rounded-control bg-background p-4">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              />
              <address className="text-sm not-italic leading-6 text-main-text">
                {request.address}
                <br />
                {request.city}, {request.state} {request.pinCode}
              </address>
            </div>
          </Card>
          {request.status === 'Completed' && request.volunteerId && (
            <ReviewForm
              key={request.id}
              requestId={request.id}
              onSaved={refresh}
            />
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="text-base font-semibold text-main-text">
              Request Progress
            </h3>
            <p className="mt-1 text-sm text-secondary-text">
              Follow the request as it moves through each stage.
            </p>
            <div className="mt-6">
              <RequestTimeline request={request} />
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-semibold text-main-text">
              Volunteer
            </h3>
            {request.volunteer ? (
              <div className="mt-4 space-y-4">
                <DetailItem
                  icon={UserRound}
                  label="Name"
                  value={request.volunteer.name}
                />
                <DetailItem
                  icon={Phone}
                  label="Contact"
                  value={request.volunteer.contact}
                />
                <p className="text-xs leading-5 text-secondary-text">
                  Share contact information only when it is necessary to
                  coordinate the accepted service request.
                </p>
              </div>
            ) : (
              <p className="mt-3 text-sm leading-6 text-secondary-text">
                {request.status === 'Cancelled'
                  ? 'This request was cancelled before a volunteer accepted it.'
                  : 'No volunteer has been assigned to this request yet.'}
              </p>
            )}
          </Card>
        </div>
      </section>

      <Modal
        description="A cancellation reason is required and will be recorded with your request."
        onClose={() => setCancelDialogOpen(false)}
        open={cancelDialogOpen}
        title="Cancel this request?"
      >
        <p className="text-sm leading-6 text-secondary-text">
          Are you sure you want to cancel <strong>{request.id}</strong>? This
          action cannot be undone.
        </p>
        <Textarea
          className="mt-4"
          label="Cancellation reason"
          maxLength={1000}
          minLength={5}
          onChange={(event) => setCancellationReason(event.target.value)}
          required
          rows={4}
          value={cancellationReason}
        />
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            disabled={isCancelling}
            onClick={() => setCancelDialogOpen(false)}
            variant="outline"
          >
            Keep Request
          </Button>
          <Button
            disabled={isCancelling || cancellationReason.trim().length < 5}
            loading={isCancelling}
            loadingLabel="Cancelling"
            onClick={handleCancelRequest}
            variant="danger"
          >
            Cancel Request
          </Button>
        </div>
      </Modal>
    </DashboardPageContent>
  )
}

export default UserRequestDetailPage
