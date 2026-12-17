import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { listAllPages } from '../../services/paginatedService.js'
import {
  createService,
  deleteService,
  listAdminServices,
  updateService,
  updateServiceStatus,
} from '../../services/serviceService.js'
import { mapService } from '../../utils/apiMappers.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import AdminDataTable from '../../components/admin-dashboard/AdminDataTable.jsx'
import AdminStatusBadge from '../../components/admin-dashboard/AdminStatusBadge.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import Modal from '../../components/ui/Modal.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Select from '../../components/ui/Select.jsx'
import Textarea from '../../components/ui/Textarea.jsx'

const categories = [
  { value: 'grocery', label: 'Grocery Assistance' },
  { value: 'transportation', label: 'Transportation' },
  { value: 'elderly-care', label: 'Elderly Care' },
  { value: 'other', label: 'Other Community Help' },
]

const emptyForm = {
  title: '',
  category: '',
  shortDescription: '',
  description: '',
  requirements: '',
}

function AdminServicesPage() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState('')
  const [saving, setSaving] = useState(false)
  const [pendingDelete, setPendingDelete] = useState(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const result = await listAllPages(listAdminServices, 'services')
      setServices(result.items.map(mapService))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(refresh, 0)
    return () => window.clearTimeout(timer)
  }, [refresh])

  function changeField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function startEdit(service) {
    setEditingId(service.id)
    setForm({
      title: service.title || '',
      category: service.category || '',
      shortDescription: service.shortDescription || '',
      description: service.description || '',
      requirements: (service.requirements || []).join('\n'),
    })
  }

  function resetForm() {
    setEditingId('')
    setForm(emptyForm)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return
    setSaving(true)
    const payload = {
      title: form.title.trim(),
      category: form.category,
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      requirements: form.requirements
        .split(/\r?\n/)
        .map((item) => item.trim())
        .filter(Boolean),
    }
    try {
      if (editingId) {
        await updateService(editingId, payload)
        toast.success('Service updated.')
      } else {
        await createService(payload)
        toast.success('Service created.')
      }
      resetForm()
      await refresh()
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleStatusChange(service) {
    try {
      await updateServiceStatus(
        service.id,
        service.status === 'active' ? 'inactive' : 'active',
      )
      toast.success(
        service.status === 'active'
          ? 'Service deactivated.'
          : 'Service activated.',
      )
      await refresh()
    } catch (requestError) {
      toast.error(requestError.message)
    }
  }

  async function handleDelete() {
    if (!pendingDelete) return
    setSaving(true)
    try {
      await deleteService(pendingDelete.id)
      setPendingDelete(null)
      toast.success('Service deleted.')
      await refresh()
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  const columns = [
    { key: 'title', label: 'Service' },
    { key: 'categoryLabel', label: 'Category' },
    {
      key: 'status',
      label: 'Status',
      render: (service) => <AdminStatusBadge status={service.status} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (service) => (
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => startEdit(service)}
            size="sm"
            variant="outline"
          >
            <Pencil aria-hidden="true" className="h-4 w-4" />
            Edit
          </Button>
          <Button
            onClick={() => handleStatusChange(service)}
            size="sm"
            variant="outline"
          >
            {service.status === 'active' ? 'Deactivate' : 'Activate'}
          </Button>
          <Button
            aria-label={`Delete ${service.title}`}
            onClick={() => setPendingDelete(service)}
            size="sm"
            variant="danger"
          >
            <Trash2 aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <DashboardPageContent>
      <SectionHeading
        title="Manage Services"
        description="Create and maintain the service listings shown to CareBridge users."
      />
      {loading || error ? (
        <ApiState error={error} loading={loading} onRetry={refresh} />
      ) : (
        <>
          <Card as="form" noValidate onSubmit={handleSubmit}>
            <h2 className="text-lg font-semibold text-main-text">
              {editingId ? 'Edit service' : 'Create a service'}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Input
                label="Title"
                maxLength={160}
                name="title"
                onChange={changeField}
                required
                value={form.title}
              />
              <Select
                label="Category"
                name="category"
                onChange={changeField}
                required
                value={form.category}
              >
                <option value="">Choose a category</option>
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </Select>
              <Textarea
                className="sm:col-span-2"
                label="Short description"
                maxLength={500}
                name="shortDescription"
                onChange={changeField}
                required
                rows={2}
                value={form.shortDescription}
              />
              <Textarea
                className="sm:col-span-2"
                label="Full description"
                maxLength={10000}
                name="description"
                onChange={changeField}
                required
                rows={5}
                value={form.description}
              />
              <Textarea
                className="sm:col-span-2"
                hint="Add one requirement per line."
                label="Requirements (optional)"
                maxLength={3000}
                name="requirements"
                onChange={changeField}
                rows={3}
                value={form.requirements}
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button disabled={saving} loading={saving} type="submit">
                <Plus aria-hidden="true" className="h-4 w-4" />
                {editingId ? 'Save Service' : 'Create Service'}
              </Button>
              {editingId && (
                <Button
                  disabled={saving}
                  onClick={resetForm}
                  type="button"
                  variant="outline"
                >
                  Cancel Edit
                </Button>
              )}
            </div>
          </Card>
          {services.length ? (
            <AdminDataTable
              columns={columns}
              label="Service records"
              rows={services}
            />
          ) : (
            <Card className="text-center" padding="lg">
              <h2 className="font-semibold text-main-text">
                No services available
              </h2>
              <p className="mt-2 text-sm text-secondary-text">
                Create a service listing to make it available to users.
              </p>
            </Card>
          )}
        </>
      )}
      <Modal
        description={`Delete ${pendingDelete?.title || 'this service'}? This action cannot be undone.`}
        onClose={() => setPendingDelete(null)}
        open={Boolean(pendingDelete)}
        title="Delete service?"
      >
        <div className="flex justify-end gap-3">
          <Button
            disabled={saving}
            onClick={() => setPendingDelete(null)}
            variant="outline"
          >
            Keep Service
          </Button>
          <Button
            disabled={saving}
            loading={saving}
            onClick={handleDelete}
            variant="danger"
          >
            Delete Service
          </Button>
        </div>
      </Modal>
    </DashboardPageContent>
  )
}

export default AdminServicesPage
