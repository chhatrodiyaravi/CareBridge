import { useState } from 'react'
import toast from 'react-hot-toast'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import Input from '../ui/Input.jsx'

function ProfileForm() {
  const { profile, updateProfile } = useUserDemo()
  const [values, setValues] = useState(profile)
  const [errors, setErrors] = useState({})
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
    const isPlaceholderPhone = values.phone.trim() === '+91 XXXXX XXXXX'
    if (
      !isPlaceholderPhone &&
      !/^[6-9]\d{9}$/.test(values.phone.replace(/\D/g, '').slice(-10))
    ) {
      nextErrors.phone = 'Enter a valid 10-digit Indian phone number.'
    }
    if (!values.address.trim()) {
      nextErrors.address = 'Address is required.'
    }
    if (!values.city.trim()) {
      nextErrors.city = 'City is required.'
    }
    if (!values.state.trim()) {
      nextErrors.state = 'State is required.'
    }
    if (!/^\d{6}$/.test(values.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a 6-digit PIN code.'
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
    await new Promise((resolve) => setTimeout(resolve, 350))
    updateProfile({
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      address: values.address.trim(),
      city: values.city.trim(),
      state: values.state.trim(),
      pinCode: values.pinCode.trim(),
    })
    toast.success('Profile updated in this demo session only.')
    setIsSaving(false)
  }

  function handleCancel() {
    setValues(profile)
    setErrors({})
  }

  return (
    <Card as="form" onSubmit={handleSubmit} noValidate>
      <div>
        <h2 className="text-lg font-semibold text-main-text">
          Personal Information
        </h2>
        <p className="mt-1 text-sm text-secondary-text">
          These sample details are kept in memory only for this demo.
        </p>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Input
          autoComplete="name"
          error={errors.fullName}
          label="Full Name"
          name="fullName"
          onChange={handleChange}
          required
          value={values.fullName}
        />
        <Input
          autoComplete="email"
          error={errors.email}
          label="Email Address"
          name="email"
          onChange={handleChange}
          required
          type="email"
          value={values.email}
        />
        <Input
          autoComplete="tel"
          error={errors.phone}
          label="Phone Number"
          name="phone"
          onChange={handleChange}
          required
          type="tel"
          value={values.phone}
        />
        <Input
          autoComplete="street-address"
          error={errors.address}
          label="Address"
          name="address"
          onChange={handleChange}
          required
          value={values.address}
        />
        <Input
          autoComplete="address-level2"
          error={errors.city}
          label="City"
          name="city"
          onChange={handleChange}
          required
          value={values.city}
        />
        <Input
          autoComplete="address-level1"
          error={errors.state}
          label="State"
          name="state"
          onChange={handleChange}
          required
          value={values.state}
        />
        <Input
          autoComplete="postal-code"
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
      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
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
    </Card>
  )
}

export default ProfileForm
