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
import {
  deleteServiceImage,
  uploadServiceImage,
} from '../../services/uploadService.js'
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
  image: null,
}

function AdminServicesPage() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState('')
  const [saving, setSaving] = useState(false)
  const [imageUploading, setImageUploading] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)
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
    if (uploadedImage) {
      deleteServiceImage(uploadedImage.publicId).catch((requestError) => {
        toast.error(
          `The unused image could not be deleted: ${requestError.message}`,
        )
      })
    }
    setEditingId(service.id)
    setForm({
      title: service.title || '',
      category: service.category || '',
      shortDescription: service.shortDescription || '',
      description: service.description || '',
      requirements: (service.requirements || []).join('\n'),
      image: service.image || null,
    })
    setUploadedImage(null)
  }

  function resetForm({ discardUploaded = true } = {}) {
    if (discardUploaded && uploadedImage) {
      deleteServiceImage(uploadedImage.publicId).catch((requestError) => {
        toast.error(
          `The unused image could not be deleted: ${requestError.message}`,
        )
      })
    }
    setUploadedImage(null)
    setEditingId('')
    setForm(emptyForm)
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (
      !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      toast.error('Choose a JPEG, PNG, or WebP image up to 5 MB.')
      return
    }

    setImageUploading(true)
    try {
      const image = await uploadServiceImage(file)
      const previousUpload = uploadedImage
      setUploadedImage(image)
      setForm((current) => ({ ...current, image }))
      if (previousUpload) {
        try {
          await deleteServiceImage(previousUpload.publicId)
        } catch (requestError) {
          toast.error(
            `The previous unused image could not be deleted: ${requestError.message}`,
          )
        }
      }
      toast.success('Service image uploaded.')
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setImageUploading(false)
    }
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
      image: form.image,
    }
    try {
      if (editingId) {
        await updateService(editingId, payload)
        toast.success('Service updated.')
      } else {
        await createService(payload)
        toast.success('Service created.')
      }
      const unusedUpload =
        uploadedImage &&
        uploadedImage.publicId !== payload.image?.publicId
          ? uploadedImage
          : null
      resetForm({ discardUploaded: false })
      if (unusedUpload) {
        try {
          await deleteServiceImage(unusedUpload.publicId)
        } catch (requestError) {
          toast.error(
            `Service saved, but the unused image could not be deleted: ${requestError.message}`,
          )
        }
      }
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
              <div className="sm:col-span-2">
                <label
                  className="block text-sm font-medium text-main-text"
                  htmlFor="service-image"
                >
                  Service image (optional)
                </label>
                <input
                  accept="image/jpeg,image/png,image/webp"
                  className="mt-2 block w-full text-sm text-secondary-text file:mr-3 file:min-h-10 file:rounded-control file:border-0 file:bg-soft-green file:px-4 file:font-medium file:text-primary-dark"
                  disabled={saving || imageUploading}
                  id="service-image"
                  onChange={handleImageUpload}
                  type="file"
                />
                {form.image?.url && (
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <img
                      alt={`${form.title || 'Service'} preview`}
                      className="h-20 w-28 rounded-control object-cover"
                      src={form.image.url}
                    />
                    <Button
                      disabled={saving || imageUploading}
                      onClick={() =>
                        setForm((current) => ({ ...current, image: null }))
                      }
                      type="button"
                      variant="outline"
                    >
                      Remove image
                    </Button>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                disabled={saving || imageUploading}
                loading={saving}
                type="submit"
              >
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
