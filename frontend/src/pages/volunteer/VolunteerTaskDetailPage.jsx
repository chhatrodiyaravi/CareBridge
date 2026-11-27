import { useState } from 'react'
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  UserRound,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import { formatDate } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import VolunteerStatusBadge from '../../components/volunteer-dashboard/VolunteerStatusBadge.jsx'
import VolunteerTaskTimeline from '../../components/volunteer-dashboard/VolunteerTaskTimeline.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Modal from '../../components/ui/Modal.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Avatar from '../../components/ui/Avatar.jsx'

function VolunteerTaskDetailPage() {
  const { id } = useParams()
  const { profile, myTasks, startTask, completeTask } = useVolunteerDemo()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const task = myTasks.find((item) => item.id === id)
  const isStarting = task?.status === 'Accepted'
  const isCompleting = task?.status === 'In Progress'
  const actionLabel = isStarting ? 'Start Task' : 'Mark as Completed'

  function handleConfirmAction() {
    const updated = isStarting ? startTask(id) : completeTask(id)
    if (!updated) {
      setConfirmOpen(false)
      toast.error('The task status has changed. Please refresh your view.')
      return
    }
    setConfirmOpen(false)
    if (isStarting) {
      toast.success('Task marked as in progress.')
    } else {
      toast.success('Task marked as completed.')
    }
  }

  if (!task) {
    return (
      <DashboardPageContent>
        <EmptyState
          action={
            <Button as={Link} to="/volunteer/my-tasks">
              View My Tasks
            </Button>
          }
          description="This task is not assigned to your volunteer demo profile."
          title="Task not found"
        />
      </DashboardPageContent>
    )
  }

  const requesterFirstName = task.requesterName.split(/\s+/)[0]

  return (
    <DashboardPageContent>
      <SectionHeading
        title={task.title}
        description={`Task ${task.id} · ${task.category}`}
        action={<VolunteerStatusBadge status={task.status} />}
      />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
        <div className="space-y-5">
          <Card as="section" aria-labelledby="task-information-title">
            <h2
              className="text-lg font-semibold text-main-text"
              id="task-information-title"
            >
              Task Information
            </h2>
            <p className="mt-3 text-sm leading-6 text-secondary-text">
              {task.description}
            </p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-secondary-text">Request ID</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {task.id}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Category</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {task.category}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs text-secondary-text">
                  <CalendarDays aria-hidden="true" className="h-4 w-4" />
                  Preferred date
                </dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {formatDate(task.preferredDate)} at {task.preferredTime}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-secondary-text">Accepted date</dt>
                <dd className="mt-1 text-sm font-medium text-main-text">
                  {formatDate(task.acceptedDate)}
                </dd>
              </div>
            </dl>
          </Card>
          <Card as="section" aria-labelledby="task-location-title">
            <h2
              className="text-lg font-semibold text-main-text"
              id="task-location-title"
            >
              Location
            </h2>
            <div className="mt-4 flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-main-text">
                  {task.area}, {task.city}
                </p>
                <p className="mt-1 text-sm text-secondary-text">
                  Address hidden for privacy: ••••••, {task.area}
                </p>
              </div>
            </div>
          </Card>
        </div>
        <div className="space-y-5">
          <Card as="section" aria-labelledby="requester-title">
            <h2
              className="text-lg font-semibold text-main-text"
              id="requester-title"
            >
              Requester
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name={requesterFirstName} size="lg" />
              <div>
                <p className="text-sm font-semibold text-main-text">
                  {requesterFirstName}
                </p>
                <p className="text-xs text-secondary-text">
                  Community member
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-secondary-text">
              Volunteer: {profile.fullName}
            </p>
          </Card>
          <Card as="section" aria-labelledby="task-progress-title">
            <h2
              className="mb-5 text-lg font-semibold text-main-text"
              id="task-progress-title"
            >
              Task Progress
            </h2>
            <VolunteerTaskTimeline task={task} />
          </Card>
          <Card as="section" aria-labelledby="task-action-title">
            <h2
              className="text-lg font-semibold text-main-text"
              id="task-action-title"
            >
              Next Step
            </h2>
            {isStarting || isCompleting ? (
              <>
                <p className="mt-2 text-sm leading-6 text-secondary-text">
                  {isStarting
                    ? 'Start when you are ready to begin this assistance task.'
                    : 'When the requested assistance is finished, mark this task as completed.'}
                </p>
                <Button
                  className="mt-5 w-full"
                  onClick={() => setConfirmOpen(true)}
                >
                  {isStarting ? (
                    <Clock3 aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                  )}
                  {actionLabel}
                </Button>
              </>
            ) : (
              <p className="mt-2 text-sm leading-6 text-secondary-text">
                This task is completed and read-only.
              </p>
            )}
          </Card>
        </div>
      </div>
      <Modal
        description={
          isStarting
            ? 'Starting this task will update its status to In Progress.'
            : 'Confirm that the assistance is finished. Completed tasks become read-only.'
        }
        onClose={() => setConfirmOpen(false)}
        open={confirmOpen}
        title={isStarting ? 'Start this task?' : 'Mark task as completed?'}
      >
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button onClick={() => setConfirmOpen(false)} variant="outline">
            Cancel
          </Button>
          <Button onClick={handleConfirmAction}>{actionLabel}</Button>
        </div>
      </Modal>
    </DashboardPageContent>
  )
}

export default VolunteerTaskDetailPage
