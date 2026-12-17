import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import { formatDate } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import AdminStatusBadge from '../../components/admin-dashboard/AdminStatusBadge.jsx'
import AdminDataTable from '../../components/admin-dashboard/AdminDataTable.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Modal from '../../components/ui/Modal.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import ApiState from '../../components/common/ApiState.jsx'

function AdminUserDetailPage() {
  const { id } = useParams()
  const { users, requests, setUserStatus, loading, error, refresh } = useAdminDemo()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const user = users.find((item) => item.id === id)
  const userRequests = requests.filter((request) => request.requesterId === id)
  const nextStatus = user?.status === 'Suspended' ? 'Active' : 'Suspended'

  async function handleStatusChange() {
    setIsSaving(true)
    try {
      await setUserStatus(id, nextStatus)
      setConfirmOpen(false)
      toast.success(`Account marked ${nextStatus.toLowerCase()}.`)
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setIsSaving(false)
    }
  }

  const requestColumns = [
    { key: 'id', label: 'Request ID' },
    { key: 'title', label: 'Request' },
    { key: 'category', label: 'Category' },
    { key: 'date', label: 'Created', render: (request) => formatDate(request.submissionDate) },
    { key: 'status', label: 'Status', render: (request) => <AdminStatusBadge status={request.status} /> },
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

  if (loading || error) {
    return (
      <DashboardPageContent>
        <ApiState error={error} loading={loading} onRetry={refresh} />
      </DashboardPageContent>
    )
  }

  if (!user) {
    return (
      <DashboardPageContent>
        <EmptyState
          action={
            <Button as={Link} to="/admin/users">
              View Users
            </Button>
          }
          description="This account is not present in the current user list."
          title="User not found"
        />
      </DashboardPageContent>
    )
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title={user.fullName}
        description={`User account ${user.id}`}
        action={<AdminStatusBadge status={user.status} />}
      />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
        <Card as="section" aria-labelledby="user-personal-information">
          <h2 className="text-lg font-semibold text-main-text" id="user-personal-information">
            Personal Information
          </h2>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-secondary-text">Full Name</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{user.fullName}</dd>
            </div>
            <div>
              <dt className="text-xs text-secondary-text">User ID</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{user.id}</dd>
            </div>
            <div>
              <dt className="text-xs text-secondary-text">Email</dt>
              <dd className="mt-1 break-all text-sm font-medium text-main-text">{user.email}</dd>
            </div>
            <div>
              <dt className="text-xs text-secondary-text">Phone</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{user.phone}</dd>
            </div>
            <div>
              <dt className="text-xs text-secondary-text">City</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{user.city}</dd>
            </div>
            <div>
              <dt className="text-xs text-secondary-text">Registration Date</dt>
              <dd className="mt-1 text-sm font-medium text-main-text">{formatDate(user.registrationDate)}</dd>
            </div>
          </dl>
        </Card>
        <Card as="section" aria-labelledby="user-account-status">
          <h2 className="text-lg font-semibold text-main-text" id="user-account-status">
            Account Status
          </h2>
          <div className="mt-4">
            <AdminStatusBadge status={user.status} />
          </div>
          <p className="mt-3 text-sm leading-6 text-secondary-text">
            This action updates the account status through CareBridge.
          </p>
          <Button
            className="mt-5 w-full"
            onClick={() => setConfirmOpen(true)}
            variant={nextStatus === 'Suspended' ? 'danger' : 'primary'}
          >
            {nextStatus === 'Suspended' ? 'Suspend Account' : 'Activate Account'}
          </Button>
        </Card>
      </div>

      <section className="space-y-4">
        <SectionHeading
          title="Assistance Request History"
          description="Service requests associated with this user."
        />
        {userRequests.length > 0 ? (
          <AdminDataTable
            columns={requestColumns}
            label={`Request history for ${user.fullName}`}
            rows={userRequests}
          />
        ) : (
          <EmptyState
            description="No service requests are associated with this user."
            title="No request history"
          />
        )}
      </section>

      <Modal
        description={`This changes the account status to ${nextStatus} and may affect the user's access.`}
        onClose={() => setConfirmOpen(false)}
        open={confirmOpen}
        title={`${nextStatus} this account?`}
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
            {nextStatus === 'Suspended' ? 'Confirm Suspension' : 'Confirm Activation'}
          </Button>
        </div>
      </Modal>
    </DashboardPageContent>
  )
}

export default AdminUserDetailPage
