import { useState } from 'react'
import {
  CalendarDays,
  Clock3,
  MapPin,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import { formatDate } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import VolunteerStatusBadge from '../../components/volunteer-dashboard/VolunteerStatusBadge.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Modal from '../../components/ui/Modal.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Avatar from '../../components/ui/Avatar.jsx'

function VolunteerRequestDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { requests, acceptRequest } = useVolunteerDemo()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const request = requests.find((item) => item.id === id)
  const canAccept =
    request?.status === 'Pending' && request?.volunteerId === null

  function handleAccept() {
    const accepted = acceptRequest(id)
    if (!accepted) {
      setConfirmOpen(false)
      toast.error('This request is no longer available.')
      return
    }
    setConfirmOpen(false)
    toast.success('Request added to My Tasks.')
    navigate(`/volunteer/my-tasks/${id}`)
  }

  if (!request) {
    return (
      <DashboardPageContent>
        <EmptyState
          action={
            <Button as={Link} to="/volunteer/requests">
              Browse Requests
            </Button>
          }
          description="This request may have been removed from the demo data."
          title="Request not found"
        />
      </DashboardPageContent>
    )
  }

  const requesterFirstName = request.requesterName.split(/\s+/)[0]

  return (
    <DashboardPageContent>
      <SectionHeading
        title={request.title}
        description={`Request ${request.id} · ${request.category}`}
        action={<VolunteerStatusBadge status={request.status} />}
      />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
        <div className="space-y-5">
          <Card as="section" aria-labelledby="request-information-title">
            <h2
              className="text-lg font-semibold text-main-text"
              id="request-information-title"
            >
              Request Information
            </h2>
            <p className="mt-3 text-sm leading-6 text-secondary-text">
              {request.description}
            </p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-secondary-text">Request ID</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.id}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Category</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.category}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs text-secondary-text">
                  <CalendarDays aria-hidden="true" className="h-4 w-4" />
                  Preferred date
                </dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {formatDate(request.preferredDate)}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs text-secondary-text">
                  <Clock3 aria-hidden="true" className="h-4 w-4" />
                  Preferred time
                </dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {request.preferredTime}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Posted</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {formatDate(request.postedDate)}
                </dd>
              </div>
            </dl>
          </Card>

          <Card as="section" aria-labelledby="location-information-title">
            <h2
              className="text-lg font-semibold text-main-text"
              id="location-information-title"
            >
              Location Information
            </h2>
            <div className="mt-4 flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-soft-green text-primary">
                <MapPin aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-medium text-main-text">
                  {request.area}, {request.city}
                </p>
                <p className="mt-1 text-sm text-secondary-text">
                  Address hidden for privacy: ••••••, {request.area}
                </p>
              </div>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-secondary-text">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 text-primary" />
              Exact address and contact information are not shown in this demo.
            </p>
          </Card>
        </div>

        <div className="space-y-5">
          <Card as="section" aria-labelledby="requester-information-title">
            <h2
              className="text-lg font-semibold text-main-text"
              id="requester-information-title"
            >
              Requester Information
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name={requesterFirstName} size="lg" />
              <div>
                <p className="text-sm font-semibold text-main-text">
                  {requesterFirstName}
                </p>
                <p className="text-xs text-secondary-text">Community member</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-secondary-text">
              Private contact details are not shown before an accepted task.
            </p>
          </Card>
          <Card as="section" aria-labelledby="accept-request-title">
            <h2
              className="text-lg font-semibold text-main-text"
              id="accept-request-title"
            >
              {canAccept ? 'Can you help?' : 'Request status'}
            </h2>
            {canAccept ? (
              <>
                <p className="mt-2 text-sm leading-6 text-secondary-text">
                  Please accept only if you can support this request at the
                  preferred date and time.
                </p>
                <Button
                  className="mt-5 w-full"
                  onClick={() => setConfirmOpen(true)}
                >
                  Accept Request
                </Button>
              </>
            ) : request.volunteerId ? (
              <>
                <p className="mt-2 text-sm leading-6 text-secondary-text">
                  This request has already been accepted and is no longer
                  available to other volunteers.
                </p>
                {request.volunteerId === 'volunteer-demo-ravi' && (
                  <Button
                    as={Link}
                    className="mt-5 w-full"
                    to={`/volunteer/my-tasks/${request.id}`}
                    variant="outline"
                  >
                    View My Task
                  </Button>
                )}
              </>
            ) : (
              <p className="mt-2 text-sm leading-6 text-secondary-text">
                This request is not currently available for acceptance.
              </p>
            )}
          </Card>
        </div>
      </div>

      <Modal
        description="Accepting means you agree to help with this task at the requested time. This demo does not contact the requester."
        onClose={() => setConfirmOpen(false)}
        open={confirmOpen}
        title="Accept this request?"
      >
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button onClick={() => setConfirmOpen(false)} variant="outline">
            Not now
          </Button>
          <Button onClick={handleAccept}>Confirm Acceptance</Button>
        </div>
      </Modal>
    </DashboardPageContent>
  )
}

export default VolunteerRequestDetailPage
