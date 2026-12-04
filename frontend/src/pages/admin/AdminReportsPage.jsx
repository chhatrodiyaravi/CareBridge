import { useMemo, useState } from 'react'
import { ExternalLink, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import { getReportTransitions } from '../../utils/adminWorkflow.js'
import { formatDateTime } from '../../utils/dateFormatting.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import AdminPriorityBadge from '../../components/admin-dashboard/AdminPriorityBadge.jsx'
import AdminStatusBadge from '../../components/admin-dashboard/AdminStatusBadge.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Modal from '../../components/ui/Modal.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import Select from '../../components/ui/Select.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Textarea from '../../components/ui/Textarea.jsx'

const pageSize = 5

function AdminReportsPage() {
  const { reports, updateReportStatus, addReportNote } = useAdminDemo()
  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('')
  const [status, setStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedReportId, setSelectedReportId] = useState(null)
  const [note, setNote] = useState('')
  const [confirmingResolve, setConfirmingResolve] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...reports]
      .filter((report) => {
        const searchable =
          `${report.id} ${report.reportedBy} ${report.category} ${report.description} ${report.relatedRequestId ?? ''}`.toLowerCase()
        return (
          (!query || searchable.includes(query)) &&
          (!priority || report.priority === priority) &&
          (!status || report.status === status)
        )
      })
      .sort((first, second) =>
        second.reportDate.localeCompare(first.reportDate),
      )
  }, [priority, reports, search, status])
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  const selectedReport = reports.find(
    (report) => report.id === selectedReportId,
  )

  function closeDetails() {
    setSelectedReportId(null)
    setConfirmingResolve(false)
    setNote('')
  }

  function handleStatusChange(nextStatus) {
    const updated = updateReportStatus(selectedReport.id, nextStatus)
    if (!updated) {
      toast.error('That report status transition is not available.')
      return
    }
    setCurrentPage(1)
    toast.success(`Report marked ${nextStatus.toLowerCase()}.`)
    setConfirmingResolve(false)
    if (nextStatus === 'Resolved') {
      closeDetails()
    }
  }

  async function handleResolve() {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 250))
    setIsSaving(false)
    handleStatusChange('Resolved')
  }

  function handleAddNote(event) {
    event.preventDefault()
    const added = addReportNote(selectedReport.id, note)
    if (!added) {
      toast.error('Enter a note before adding it.')
      return
    }
    setNote('')
    toast.success('Internal demo note added.')
  }

  function clearFilters() {
    setSearch('')
    setPriority('')
    setStatus('')
    setCurrentPage(1)
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Reports & Issues"
        description="Review fictional reports and track their demo review status."
      />
      <Card as="section" aria-label="Report search and filters" padding="md">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <label className="relative sm:col-span-2">
            <span className="sr-only">Search reports</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-text"
            />
            <input
              aria-label="Search reports"
              className="min-h-11 w-full rounded-control border border-border bg-white pl-9 pr-3 text-sm text-main-text placeholder:text-secondary-text focus:border-primary focus:outline-none"
              onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Report ID, reporter or details"
              type="search"
              value={search}
            />
          </label>
          <Select
            aria-label="Filter reports by priority"
            label="Priority"
            onChange={(event) => {
              setPriority(event.target.value)
              setCurrentPage(1)
            }}
            value={priority}
          >
            <option value="">All priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </Select>
          <Select
            aria-label="Filter reports by status"
            label="Status"
            onChange={(event) => {
              setStatus(event.target.value)
              setCurrentPage(1)
            }}
            value={status}
          >
            <option value="">All statuses</option>
            <option value="Open">Open</option>
            <option value="Under Review">Under Review</option>
            <option value="Resolved">Resolved</option>
          </Select>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-secondary-text">
            {filteredReports.length} report
            {filteredReports.length === 1 ? '' : 's'} found
          </p>
          <Button onClick={clearFilters} variant="outline">
            Clear Filters
          </Button>
        </div>
      </Card>
      {filteredReports.length ? (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            {paginatedReports.map((report) => (
              <Card as="article" className="flex flex-col" key={report.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-secondary-text">
                      {report.id}
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-main-text">
                      {report.category}
                    </h2>
                  </div>
                  <AdminStatusBadge status={report.status} />
                </div>
                <p className="mt-3 flex-1 text-sm leading-6 text-secondary-text">
                  {report.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-secondary-text">
                  <span>Reported by {report.reportedBy}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatDateTime(report.reportDate)}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <AdminPriorityBadge priority={report.priority} />
                    {report.relatedRequestId && (
                      <Link
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-dark"
                        to={`/admin/requests/${report.relatedRequestId}`}
                      >
                        {report.relatedRequestId}
                        <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                  <Button
                    onClick={() => setSelectedReportId(report.id)}
                    size="sm"
                    variant="outline"
                  >
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            itemLabel="reports"
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={filteredReports.length}
          />
        </>
      ) : (
        <EmptyState
          action={
            <Button onClick={clearFilters} variant="outline">
              Clear Filters
            </Button>
          }
          description="Try changing the search or filters."
          title="No reports found"
        />
      )}
      <p className="text-xs leading-5 text-secondary-text">
        These reports are sample data only. This interface is not connected to
        a real reporting or moderation service.
      </p>

      <Modal
        description={
          selectedReport
            ? `${selectedReport.id} · Reported by ${selectedReport.reportedBy} · ${formatDateTime(selectedReport.reportDate)}`
            : ''
        }
        onClose={closeDetails}
        open={Boolean(selectedReport)}
        title={
          confirmingResolve
            ? 'Resolve this report?'
            : selectedReport?.category ?? 'Report details'
        }
      >
        {selectedReport && (
          <div className="space-y-5">
            {confirmingResolve ? (
              <>
                <p className="text-sm leading-6 text-secondary-text">
                  This changes the sample report to Resolved. No real report
                  will be closed and no reporter will be contacted.
                </p>
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <Button
                    disabled={isSaving}
                    onClick={() => setConfirmingResolve(false)}
                    variant="outline"
                  >
                    Go Back
                  </Button>
                  <Button
                    loading={isSaving}
                    loadingLabel="Resolving"
                    onClick={handleResolve}
                    variant="primary"
                  >
                    Confirm Resolution
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <AdminStatusBadge status={selectedReport.status} />
                  <AdminPriorityBadge priority={selectedReport.priority} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-main-text">
                    Description
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-secondary-text">
                    {selectedReport.description}
                  </p>
                </div>
                {selectedReport.relatedRequestId && (
                  <p className="text-sm text-secondary-text">
                    Related request:{' '}
                    <Link
                      className="font-medium text-primary hover:text-primary-dark"
                      onClick={closeDetails}
                      to={`/admin/requests/${selectedReport.relatedRequestId}`}
                    >
                      {selectedReport.relatedRequestId}
                    </Link>
                  </p>
                )}
                <div>
                  <h3 className="text-sm font-semibold text-main-text">
                    Internal Demo Notes
                  </h3>
                  {selectedReport.internalNotes.length ? (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-secondary-text">
                      {selectedReport.internalNotes.map((internalNote, index) => (
                        <li key={`${selectedReport.id}-note-${index}`}>
                          {internalNote}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-sm text-secondary-text">
                      No internal notes yet.
                    </p>
                  )}
                  <form className="mt-3 space-y-3" onSubmit={handleAddNote}>
                    <Textarea
                      label="Add internal note"
                      onChange={(event) => setNote(event.target.value)}
                      rows={3}
                      value={note}
                    />
                    <Button size="sm" type="submit" variant="outline">
                      Add Note
                    </Button>
                  </form>
                </div>
                <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-4">
                  {getReportTransitions(selectedReport.status).map(
                    (nextStatus) => (
                      <Button
                        key={nextStatus}
                        onClick={() =>
                          nextStatus === 'Resolved'
                            ? setConfirmingResolve(true)
                            : handleStatusChange(nextStatus)
                        }
                        size="sm"
                        variant={nextStatus === 'Resolved' ? 'primary' : 'outline'}
                      >
                        Mark {nextStatus}
                      </Button>
                    ),
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </Modal>
    </DashboardPageContent>
  )
}

export default AdminReportsPage
