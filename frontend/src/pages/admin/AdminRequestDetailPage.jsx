import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import { getRequestTransitions } from '../../utils/adminWorkflow.js'
import { formatDate } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import RequestTimeline from '../../components/user-dashboard/RequestTimeline.jsx'
import AdminStatusBadge from '../../components/admin-dashboard/AdminStatusBadge.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Input from '../../components/ui/Input.jsx'
import Modal from '../../components/ui/Modal.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Select from '../../components/ui/Select.jsx'
import Textarea from '../../components/ui/Textarea.jsx'

function AdminRequestDetailPage() {
  const { id } = useParams()
  const {
    requests,
    users,
    volunteers,
    updateRequestStatus,
    cancelRequest,
    addRequestNote,
  } = useAdminDemo()
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedVolunteerId, setSelectedVolunteerId] = useState('')
  const [note, setNote] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const request = requests.find((item) => item.id === id)
  const requester = users.find((user) => user.id === request?.requesterId)
  const volunteer = volunteers.find(
    (item) => item.id === request?.volunteerId,
  )
  const activeVolunteers = volunteers.filter(
    (item) => item.status === 'Active',
  )
  const transitions = request
    ? getRequestTransitions(request.status).filter(
        (status) => status !== 'Cancelled',
      )
    : []
  const effectiveSelectedStatus = transitions.includes(selectedStatus)
    ? selectedStatus
    : transitions[0] ?? ''
  const chosenVolunteerId =
    selectedVolunteerId || activeVolunteers[0]?.id || ''

  async function handleStatusUpdate(event) {
    event.preventDefault()
    if (!effectiveSelectedStatus) return

    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 250))
    const updated = updateRequestStatus(
      id,
      effectiveSelectedStatus,
      effectiveSelectedStatus === 'Accepted' ? chosenVolunteerId : null,
    )
    setIsSaving(false)
    setSelectedStatus('')
    if (!updated) {
      toast.error('That request status transition is not available.')
      return
    }
    toast.success(`Request status updated to ${effectiveSelectedStatus}.`)
  }

  async function handleCancelRequest() {
    setIsCancelling(true)
    await new Promise((resolve) => setTimeout(resolve, 250))
    const cancelled = cancelRequest(id)
    setIsCancelling(false)
    setCancelDialogOpen(false)
    if (!cancelled) {
      toast.error('This request can no longer be cancelled.')
      return
    }
    toast.success('Sample request cancelled.')
  }

  function handleAddNote(event) {
    event.preventDefault()
    const added = addRequestNote(id, note)
    if (!added) {
      toast.error('Enter a note before adding it.')
      return
    }
    setNote('')
    toast.success('Internal demo note added.')
  }

  if (!request) {
    return (
      <DashboardPageContent>
        <EmptyState
          action={
            <Button as={Link} to="/admin/requests">
              View Requests
            </Button>
          }
          description="This sample request could not be found."
          title="Request not found"
        />
      </DashboardPageContent>
    )
  }

  const canCancel =
    request.status !== 'Completed' && request.status !== 'Cancelled'

  return (
    <DashboardPageContent>
      <SectionHeading
        title={request.title}
        description={`Request ${request.id} · ${request.category}`}
        action={<AdminStatusBadge status={request.status} />}
      />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
        <div className="space-y-5">
          <Card as="section" aria-labelledby="admin-request-information">
            <h2 className="text-lg font-semibold text-main-text" id="admin-request-information">
              Request Information
            </h2>
            <p className="mt-3 text-sm leading-6 text-secondary-text">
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
                <dt className="text-xs text-secondary-text">Created Date</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">{formatDate(request.submissionDate)}</dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Preferred Date & Time</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {formatDate(request.preferredDate)} at {request.preferredTime}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Location</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.area}, {request.city}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Address</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.address}
                </dd>
              </div>
            </dl>
          </Card>
          <Card as="section" aria-labelledby="requester-details">
            <h2 className="text-lg font-semibold text-main-text" id="requester-details">
              Requester Information
            </h2>
            {requester ? (
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-secondary-text">Name</dt>
                  <dd className="mt-1 text-sm font-medium text-main-text">
                    <Link
                      className="text-primary hover:text-primary-dark"
                      to={`/admin/users/${requester.id}`}
                    >
                      {requester.fullName}
                    </Link>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">User ID</dt>
                  <dd className="mt-1 text-sm font-medium text-main-text">{requester.id}</dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">Email</dt>
                  <dd className="mt-1 break-all text-sm font-medium text-main-text">{requester.email}</dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">Phone</dt>
                  <dd className="mt-1 text-sm font-medium text-main-text">{requester.phone}</dd>
                </div>
              </dl>
            ) : request.requesterName ? (
              <p className="mt-3 text-sm text-secondary-text">
                {request.requesterName} · Demo requester profile
              </p>
            ) : (
              <p className="mt-3 text-sm text-secondary-text">
                No requester profile is linked to this sample request.
              </p>
            )}
          </Card>
          <Card as="section" aria-labelledby="assigned-volunteer-details">
            <h2 className="text-lg font-semibold text-main-text" id="assigned-volunteer-details">
              Assigned Volunteer
            </h2>
            {volunteer ? (
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-secondary-text">Name</dt>
                  <dd className="mt-1 text-sm font-medium text-main-text">
                    <Link
                      className="text-primary hover:text-primary-dark"
                      to={`/admin/volunteers/${volunteer.id}`}
                    >
                      {volunteer.fullName}
                    </Link>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">Volunteer ID</dt>
                  <dd className="mt-1 text-sm font-medium text-main-text">{volunteer.id}</dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">Email</dt>
                  <dd className="mt-1 break-all text-sm font-medium text-main-text">{volunteer.email}</dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text">Status</dt>
                  <dd className="mt-1">
                    <AdminStatusBadge status={volunteer.status} />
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
          <Card as="section" aria-labelledby="request-timeline-title">
            <h2 className="mb-5 text-lg font-semibold text-main-text" id="request-timeline-title">
              Status Timeline
            </h2>
            <RequestTimeline request={request} />
          </Card>
          <Card as="section" aria-labelledby="admin-request-actions">
            <h2 className="text-lg font-semibold text-main-text" id="admin-request-actions">
              Admin Actions
            </h2>
            {transitions.length > 0 ? (
              <form className="mt-4 space-y-4" onSubmit={handleStatusUpdate}>
                <Select
                  label="Move to status"
                  onChange={(event) => setSelectedStatus(event.target.value)}
                  value={effectiveSelectedStatus}
                >
                  {transitions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </Select>
                {effectiveSelectedStatus === 'Accepted' && (
                  <Select
                    label="Assign active volunteer"
                    onChange={(event) =>
                      setSelectedVolunteerId(event.target.value)
                    }
                    required
                    value={chosenVolunteerId}
                  >
                    {activeVolunteers.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.fullName} · {item.city}
                      </option>
                    ))}
                  </Select>
                )}
                <Button
                  className="w-full"
                  disabled={
                    isSaving ||
                    (effectiveSelectedStatus === 'Accepted' &&
                      !chosenVolunteerId)
                  }
                  loading={isSaving}
                  loadingLabel="Updating"
                  type="submit"
                >
                  Update Status
                </Button>
              </form>
            ) : (
              <p className="mt-2 text-sm leading-6 text-secondary-text">
                This request is in a final status and cannot be changed through
                the workflow.
              </p>
            )}
            {canCancel && (
              <Button
                className="mt-3 w-full"
                onClick={() => setCancelDialogOpen(true)}
                variant="danger"
              >
                Cancel Request
              </Button>
            )}
            <p className="mt-3 text-xs leading-5 text-secondary-text">
              Demo actions update this page only and do not notify real users.
            </p>
          </Card>
        </div>
      </div>

      <section className="space-y-4">
        <SectionHeading
          title="Internal Demo Notes"
          description="Notes are visible only in this admin demo session."
        />
        <Card as="section">
          {request.internalNotes.length ? (
            <ul className="mb-5 list-disc space-y-2 pl-5 text-sm text-main-text">
              {request.internalNotes.map((internalNote, index) => (
                <li key={`${request.id}-note-${index}`}>{internalNote}</li>
              ))}
            </ul>
          ) : (
            <p className="mb-5 text-sm text-secondary-text">
              No internal notes have been added.
            </p>
          )}
          <form className="space-y-3" onSubmit={handleAddNote}>
            <Input
              label="Add a note"
              onChange={(event) => setNote(event.target.value)}
              placeholder="Write an internal note"
              value={note}
            />
            <Button type="submit" variant="outline">
              Add Internal Note
            </Button>
          </form>
        </Card>
      </section>

      <Modal
        description="This marks the sample request as Cancelled and removes it from active task statistics. No real requester or volunteer will be contacted."
        onClose={() => setCancelDialogOpen(false)}
        open={cancelDialogOpen}
        title="Cancel this request?"
      >
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            disabled={isCancelling}
            onClick={() => setCancelDialogOpen(false)}
            variant="outline"
          >
            Keep Request
          </Button>
          <Button
            loading={isCancelling}
            loadingLabel="Cancelling"
            onClick={handleCancelRequest}
            variant="danger"
          >
            Confirm Cancellation
          </Button>
        </div>
      </Modal>
    </DashboardPageContent>
  )
}

export default AdminRequestDetailPage
