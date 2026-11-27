import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import { formatDate } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import AdminDataTable from '../../components/admin-dashboard/AdminDataTable.jsx'
import AdminStatusBadge from '../../components/admin-dashboard/AdminStatusBadge.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Modal from '../../components/ui/Modal.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function AdminVolunteerDetailPage() {
  const { id } = useParams()
  const {
    volunteers,
    requests,
    volunteerTaskStats,
    setVolunteerStatus,
  } = useAdminDemo()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const volunteer = volunteers.find((item) => item.id === id)
  const tasks = requests.filter((request) => request.volunteerId === id)
  const taskStats = volunteerTaskStats[id]
  const nextStatus =
    volunteer?.status === 'Suspended' ? 'Active' : 'Suspended'

  async function handleStatusChange() {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 250))
    const updated = setVolunteerStatus(id, nextStatus)
    setIsSaving(false)
    setConfirmOpen(false)
    if (!updated) {
      toast.error('The demo volunteer status could not be updated.')
      return
    }
    toast.success(`Demo volunteer marked ${nextStatus.toLowerCase()}.`)
  }

  const taskColumns = [
    { key: 'id', label: 'Request ID' },
    { key: 'title', label: 'Task' },
    { key: 'category', label: 'Category' },
    {
      key: 'preferredDate',
      label: 'Preferred Date',
      render: (request) => formatDate(request.preferredDate),
    },
    {
      key: 'status',
      label: 'Status',
      render: (request) => <AdminStatusBadge status={request.status} />,
    },
    {
      key: 'action',
      label: 'Action',
      render: (request) => (
        <Button
          as={Link}
          size="sm"
          to={`/admin/requests/${request.id}`}
          variant="outline"
        >
          View
        </Button>
      ),
    },
  ]

  if (!volunteer) {
    return (
      <DashboardPageContent>
        <EmptyState
          action={
            <Button as={Link} to="/admin/volunteers">
              View Volunteers
            </Button>
          }
          description="This sample volunteer could not be found."
          title="Volunteer not found"
        />
      </DashboardPageContent>
    )
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title={volunteer.fullName}
        description={`Volunteer account ${volunteer.id}`}
        action={<AdminStatusBadge status={volunteer.status} />}
      />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
        <Card as="section" aria-labelledby="volunteer-information">
          <h2 className="text-lg font-semibold text-main-text" id="volunteer-information">
            Personal and Volunteer Information
          </h2>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-secondary-text">Full Name</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{volunteer.fullName}</dd>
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
              <dt className="text-xs text-secondary-text">Phone</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{volunteer.phone}</dd>
            </div>
            <div>
              <dt className="text-xs text-secondary-text">City</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{volunteer.city}</dd>
            </div>
            <div>
              <dt className="text-xs text-secondary-text">Availability</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{volunteer.availability}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-secondary-text">Assistance Categories</dt>
              <dd className="mt-1 flex flex-wrap gap-2">
                {volunteer.categories.map((category) => (
                  <span
                    className="rounded-full bg-soft-green px-2.5 py-1 text-xs font-medium text-primary-dark"
                    key={category}
                  >
                    {category}
                  </span>
                ))}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-secondary-text">Introduction</dt>
              <dd className="mt-1 text-sm leading-6 text-main-text">
                {volunteer.introduction}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-secondary-text">Registration Date</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">
                {formatDate(volunteer.registrationDate)}
              </dd>
            </div>
          </dl>
        </Card>
        <div className="space-y-5">
          <section aria-label="Volunteer task statistics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <Card padding="md">
              <p className="text-sm text-secondary-text">Completed Tasks</p>
              <p className="mt-2 text-2xl font-semibold text-main-text">
                {taskStats?.completedTasks ?? volunteer.completedTasks}
              </p>
            </Card>
            <Card padding="md">
              <p className="text-sm text-secondary-text">Active Tasks</p>
              <p className="mt-2 text-2xl font-semibold text-main-text">
                {taskStats?.activeTasks ?? volunteer.activeTasks}
              </p>
            </Card>
          </section>
          <Card as="section" aria-labelledby="volunteer-status">
            <h2 className="text-lg font-semibold text-main-text" id="volunteer-status">
              Volunteer Status
            </h2>
            <div className="mt-4">
              <AdminStatusBadge status={volunteer.status} />
            </div>
            <p className="mt-3 text-sm leading-6 text-secondary-text">
              This action changes only the sample volunteer status for this demo.
            </p>
            <Button
              className="mt-5 w-full"
              onClick={() => setConfirmOpen(true)}
              variant={nextStatus === 'Suspended' ? 'danger' : 'primary'}
            >
              {nextStatus === 'Suspended'
                ? 'Suspend Volunteer'
                : 'Activate Volunteer'}
            </Button>
          </Card>
        </div>
      </div>

      <section className="space-y-4">
        <SectionHeading
          title="Assigned Request History"
          description="Sample tasks associated with this volunteer."
        />
        {tasks.length ? (
          <AdminDataTable
            columns={taskColumns}
            label={`Tasks for ${volunteer.fullName}`}
            rows={tasks}
          />
        ) : (
          <EmptyState
            description="No sample requests are assigned to this volunteer."
            title="No task history"
          />
        )}
      </section>

      <Modal
        description={`This only changes the sample volunteer status to ${nextStatus}. No real account access will be affected.`}
        onClose={() => setConfirmOpen(false)}
        open={confirmOpen}
        title={`${nextStatus} this volunteer?`}
      >
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            disabled={isSaving}
            onClick={() => setConfirmOpen(false)}
            variant="outline"
          >
            Cancel
          </Button>
          <Button
            loading={isSaving}
            loadingLabel="Updating"
            onClick={handleStatusChange}
            variant={nextStatus === 'Suspended' ? 'danger' : 'primary'}
          >
            Confirm {nextStatus === 'Suspended' ? 'Suspension' : 'Activation'}
          </Button>
        </div>
      </Modal>
    </DashboardPageContent>
  )
}

export default AdminVolunteerDetailPage
