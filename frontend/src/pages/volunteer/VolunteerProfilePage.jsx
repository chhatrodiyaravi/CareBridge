import { useState } from 'react'
import toast from 'react-hot-toast'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import { volunteerCategories } from '../../data/volunteer/volunteerProfile.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Avatar from '../../components/ui/Avatar.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Select from '../../components/ui/Select.jsx'
import Textarea from '../../components/ui/Textarea.jsx'

function VolunteerProfilePage() {
  const { profile, updateProfile } = useVolunteerDemo()
  const [values, setValues] = useState(profile)
  const [errors, setErrors] = useState({})
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function handleCategoryChange(category) {
    setValues((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category],
    }))
    setErrors((current) => ({ ...current, categories: '' }))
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
    for (const field of ['address', 'city', 'state', 'availability']) {
      if (!values[field].trim()) {
        nextErrors[field] = 'This field is required.'
      }
    }
    if (!/^\d{6}$/.test(values.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a 6-digit PIN code.'
    }
    if (values.categories.length === 0) {
      nextErrors.categories = 'Select at least one assistance category.'
    }
    if (values.introduction.trim().length < 10) {
      nextErrors.introduction = 'Enter at least 10 characters.'
    }
    return nextErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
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
      address: values.address.trim(),
      city: values.city.trim(),
      state: values.state.trim(),
      pinCode: values.pinCode.trim(),
      availability: values.availability.trim(),
      introduction: values.introduction.trim(),
    }
    updateProfile(updatedProfile)
    setValues(updatedProfile)
    setIsSaving(false)
    setIsEditing(false)
    toast.success('Profile updated in this demo session only.')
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
        description="Keep your volunteer information and availability up to date."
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
            <p className="text-sm text-secondary-text">CareBridge Volunteer</p>
            <p className="mt-1 text-xs text-secondary-text">
              Your profile is a fictional demo and is stored in memory only.
            </p>
          </div>
        </div>

        <section className="mt-6">
          <h3 className="text-base font-semibold text-main-text">
            Personal Information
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
              autoComplete="street-address"
              disabled={!isEditing || isSaving}
              error={errors.address}
              label="Address"
              name="address"
              onChange={handleChange}
              required
              value={values.address}
            />
            <Input
              autoComplete="address-level2"
              disabled={!isEditing || isSaving}
              error={errors.city}
              label="City"
              name="city"
              onChange={handleChange}
              required
              value={values.city}
            />
            <Input
              autoComplete="address-level1"
              disabled={!isEditing || isSaving}
              error={errors.state}
              label="State"
              name="state"
              onChange={handleChange}
              required
              value={values.state}
            />
            <Input
              autoComplete="postal-code"
              disabled={!isEditing || isSaving}
              error={errors.pinCode}
              inputMode="numeric"
              label="PIN Code"
              maxLength={6}
              name="pinCode"
              onChange={handleChange}
              required
              value={values.pinCode}
            />
          </div>
        </section>

        <section className="mt-8 border-t border-border pt-6">
          <h3 className="text-base font-semibold text-main-text">
            Volunteer Information
          </h3>
          <fieldset className="mt-4">
            <legend className="text-sm font-medium text-main-text">
              Assistance Categories
              <span aria-hidden="true" className="ml-1 text-red-700">
                *
              </span>
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {volunteerCategories.map((category) => (
                <label
                  className={`flex items-center gap-2 rounded-control border border-border p-3 text-sm ${
                    isEditing ? 'cursor-pointer' : 'opacity-75'
                  }`}
                  key={category}
                >
                  <input
                    checked={values.categories.includes(category)}
                    disabled={!isEditing || isSaving}
                    onChange={() => handleCategoryChange(category)}
                    type="checkbox"
                  />
                  {category}
                </label>
              ))}
            </div>
            {errors.categories && (
              <p className="mt-2 text-sm text-red-700" role="alert">
                {errors.categories}
              </p>
            )}
          </fieldset>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Select
              disabled={!isEditing || isSaving}
              error={errors.availability}
              label="Availability"
              name="availability"
              onChange={handleChange}
              required
              value={values.availability}
            >
              <option value="">Select availability</option>
              <option value="Weekdays">Weekdays</option>
              <option value="Weekends">Weekends</option>
              <option value="Flexible">Flexible</option>
            </Select>
            <Textarea
              disabled={!isEditing || isSaving}
              error={errors.introduction}
              label="Short Introduction"
              name="introduction"
              onChange={handleChange}
              required
              rows={4}
              value={values.introduction}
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

export default VolunteerProfilePage
