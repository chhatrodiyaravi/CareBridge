import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { getAdminRequest } from '../../services/requestService.js'
import { mapRequest } from '../../utils/apiMappers.js'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import { formatDate } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import RequestTimeline from '../../components/user-dashboard/RequestTimeline.jsx'
import AdminStatusBadge from '../../components/admin-dashboard/AdminStatusBadge.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Modal from '../../components/ui/Modal.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Textarea from '../../components/ui/Textarea.jsx'

function AdminRequestDetailPage() {
  const { id } = useParams()
  const { volunteers, cancelRequest, rejectRequest } = useAdminDemo()
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cancelOpen, setCancelOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [saving, setSaving] = useState(false)

  const loadRequest = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setRequest(mapRequest(await getAdminRequest(id)))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    const timer = window.setTimeout(loadRequest, 0)
    return () => window.clearTimeout(timer)
  }, [loadRequest])

  async function handleRequestAction(action, successMessage) {
    if (reason.trim().length < 5) {
      toast.error('Enter a reason of at least 5 characters.')
      return
    }
    setSaving(true)
    try {
      setRequest(await action(id, reason.trim()))
      setReason('')
      setCancelOpen(false)
      setRejectOpen(false)
      toast.success(successMessage)
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading || error) {
    return (
      <DashboardPageContent>
        <ApiState error={error} loading={loading} onRetry={loadRequest} />
      </DashboardPageContent>
    )
  }

  if (!request) {
    return (
      <DashboardPageContent>
        <EmptyState
          action={<Button as={Link} to="/admin/requests">View Requests</Button>}
          description="This service request could not be found."
          title="Request not found"
        />
      </DashboardPageContent>
    )
  }

  const assignedVolunteer = volunteers.find(
    (volunteer) => volunteer.userId === request.volunteerId,
  )
  const canCancel = ['Pending', 'Accepted'].includes(request.status)
  const canReject = request.status === 'Pending'

  return (
    <DashboardPageContent>
      <SectionHeading
        title={request.title}
        description={`Request ${request.id} · ${request.category}`}
        action={<AdminStatusBadge status={request.status} />}
      />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
        <div className="space-y-5">
          <Card as="section">
            <h2 className="text-lg font-semibold text-main-text">
              Request Information
            </h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-secondary-text">
              {request.description}
            </p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-secondary-text">Request ID</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">{request.id}</dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Category</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">{request.category}</dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Created</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">{formatDate(request.submissionDate)}</dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Preferred Date & Time</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {formatDate(request.preferredDate)} · {request.preferredTime}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Location</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.city}, {request.state} {request.pinCode}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Address</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.address || 'Not provided'}
                </dd>
              </div>
            </dl>
            {request.cancellationReason && (
              <p className="mt-5 text-sm text-secondary-text">
                Cancellation reason: {request.cancellationReason}
              </p>
            )}
            {request.rejectionReason && (
              <p className="mt-2 text-sm text-secondary-text">
                Rejection reason: {request.rejectionReason}
              </p>
            )}
          </Card>
          <Card as="section">
            <h2 className="text-lg font-semibold text-main-text">
              Requester Information
            </h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-secondary-text">Name</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.requesterName || 'Not available'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">User ID</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.requesterId || 'Not available'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Email</dt>
                <dd className="mt-1 break-all text-sm font-medium text-main-text">
                  {request.requesterEmail || 'Not provided'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Phone</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.requesterPhone || 'Not provided'}
                </dd>
              </div>
            </dl>
          </Card>
          <Card as="section">
            <h2 className="text-lg font-semibold text-main-text">
              Assigned Volunteer
            </h2>
            {request.volunteer ? (
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-secondary-text">Name</dt>
                  <dd className="mt-1 text-sm font-medium text-main-text">
                    {request.volunteer.name || 'Not provided'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">Application</dt>
                  <dd className="mt-1 text-sm font-medium text-main-text">
                    {assignedVolunteer ? (
                      <Link
                        className="text-primary hover:text-primary-dark"
                        to={`/admin/volunteers/${assignedVolunteer.id}`}
                      >
                        View volunteer
                      </Link>
                    ) : (
                      'Not available'
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">Email</dt>
                  <dd className="mt-1 break-all text-sm font-medium text-main-text">
                    {request.volunteer.email || 'Not provided'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">Phone</dt>
                  <dd className="mt-1 text-sm font-medium text-main-text">
                    {request.volunteer.contact || 'Not provided'}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="mt-3 text-sm text-secondary-text">
                No volunteer is assigned to this request.
              </p>
            )}
          </Card>
        </div>
        <div className="space-y-5">
          <Card as="section">
            <h2 className="mb-5 text-lg font-semibold text-main-text">
              Status Timeline
            </h2>
            <RequestTimeline request={request} />
          </Card>
          <Card as="section">
            <h2 className="text-lg font-semibold text-main-text">
              Admin Actions
            </h2>
            {canReject && (
              <Button
                className="mt-4 w-full"
                onClick={() => setRejectOpen(true)}
                variant="outline"
              >
                Reject Request
              </Button>
            )}
            {canCancel && (
              <Button
                className="mt-3 w-full"
                onClick={() => setCancelOpen(true)}
                variant="danger"
              >
                Cancel Request
              </Button>
            )}
            {!canCancel && !canReject && (
              <p className="mt-3 text-sm leading-6 text-secondary-text">
                No administrative status changes are available for this request.
              </p>
            )}
          </Card>
        </div>
      </div>

      <Modal
        description="A cancellation reason is required and will be recorded with this request."
        onClose={() => setCancelOpen(false)}
        open={cancelOpen}
        title="Cancel this request?"
      >
        <Textarea
          label="Cancellation reason"
          maxLength={1000}
          minLength={5}
          onChange={(event) => setReason(event.target.value)}
          required
          rows={4}
          value={reason}
        />
        <div className="mt-5 flex justify-end gap-3">
          <Button disabled={saving} onClick={() => setCancelOpen(false)} variant="outline">
            Keep Request
          </Button>
          <Button
            disabled={saving || reason.trim().length < 5}
            loading={saving}
            loadingLabel="Cancelling"
            onClick={() => handleRequestAction(cancelRequest, 'Request cancelled.')}
            variant="danger"
          >
            Cancel Request
          </Button>
        </div>
      </Modal>
      <Modal
        description="A rejection reason is required and will be recorded with this request."
        onClose={() => setRejectOpen(false)}
        open={rejectOpen}
        title="Reject this request?"
      >
        <Textarea
          label="Rejection reason"
          maxLength={1000}
          minLength={5}
          onChange={(event) => setReason(event.target.value)}
          required
          rows={4}
          value={reason}
        />
        <div className="mt-5 flex justify-end gap-3">
          <Button disabled={saving} onClick={() => setRejectOpen(false)} variant="outline">
            Keep Request
          </Button>
          <Button
            disabled={saving || reason.trim().length < 5}
            loading={saving}
            loadingLabel="Rejecting"
            onClick={() => handleRequestAction(rejectRequest, 'Request rejected.')}
            variant="danger"
          >
            Reject Request
          </Button>
        </div>
      </Modal>
    </DashboardPageContent>
  )
}

export default AdminRequestDetailPage
