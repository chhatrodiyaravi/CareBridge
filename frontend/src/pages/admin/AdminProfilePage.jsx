import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAdminDemo } from '../../context/AdminDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Avatar from '../../components/ui/Avatar.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'

function AdminProfilePage() {
  const { profile, updateProfile } = useAdminDemo()
  const [values, setValues] = useState(profile)
  const [errors, setErrors] = useState({})
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function validate() {
    const nextErrors = {}
    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter at least 2 characters.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/\D/g, '').slice(-10))) {
      nextErrors.phone = 'Enter a valid 10-digit Indian phone number.'
    }
    return nextErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      toast.error('Please correct the highlighted fields.')
      return
    }

    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 300))
    const updatedProfile = {
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    }
    updateProfile(updatedProfile)
    setValues(updatedProfile)
    setIsSaving(false)
    setIsEditing(false)
    toast.success('Admin profile updated in this demo session only.')
  }

  function handleCancel() {
    setValues(profile)
    setErrors({})
    setIsEditing(false)
  }

  return (
    <DashboardPageContent>
      <SectionHeading
        title="My Profile"
        description="Manage the fictional administrator details shown in this demo."
        action={
          !isEditing && (
            <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
          )
        }
      />
      <Card as="form" onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
          <Avatar name={values.fullName} size="xl" />
          <div>
            <h2 className="text-lg font-semibold text-main-text">
              {values.fullName}
            </h2>
            <p className="text-sm text-secondary-text">{values.role}</p>
            <p className="mt-1 text-xs text-secondary-text">
              Profile changes are kept in memory only for this demo.
            </p>
          </div>
        </div>
        <section className="mt-6">
          <h3 className="text-base font-semibold text-main-text">
            Administrator Information
          </h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Input
              autoComplete="name"
              disabled={!isEditing || isSaving}
              error={errors.fullName}
              label="Full Name"
              name="fullName"
              onChange={handleChange}
              required
              value={values.fullName}
            />
            <Input
              autoComplete="email"
              disabled={!isEditing || isSaving}
              error={errors.email}
              label="Email"
              name="email"
              onChange={handleChange}
              required
              type="email"
              value={values.email}
            />
            <Input
              autoComplete="tel"
              disabled={!isEditing || isSaving}
              error={errors.phone}
              label="Phone"
              name="phone"
              onChange={handleChange}
              required
              type="tel"
              value={values.phone}
            />
            <Input
              disabled
              label="Role"
              name="role"
              value={values.role}
            />
          </div>
        </section>
        {isEditing && (
          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <Button
              disabled={isSaving}
              onClick={handleCancel}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              loading={isSaving}
              loadingLabel="Saving"
              type="submit"
            >
              Save Changes
            </Button>
          </div>
        )}
      </Card>
    </DashboardPageContent>
  )
}

export default AdminProfilePage
