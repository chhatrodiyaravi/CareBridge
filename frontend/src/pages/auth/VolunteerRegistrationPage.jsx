import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import FormSection from '../../components/auth/FormSection.jsx'
import RegistrationDetailsFields from '../../components/auth/RegistrationDetailsFields.jsx'
import TermsCheckbox from '../../components/auth/TermsCheckbox.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Select from '../../components/ui/Select.jsx'
import Textarea from '../../components/ui/Textarea.jsx'
import { validateRegistration } from '../../utils/registrationValidation.js'

const assistanceCategories = [
  'Grocery Assistance',
  'Transportation',
  'Medicine Pickup',
  'Daily-Life Assistance',
  'Elderly Support',
  'Other Community Help',
]

const availabilityOptions = ['Weekdays', 'Weekends', 'Flexible']

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  address: '',
  city: '',
  state: '',
  pinCode: '',
  categories: [],
  availability: '',
  introduction: '',
  acceptTerms: false,
}

function VolunteerRegistrationPage() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateValues(nextValues) {
    setValues(nextValues)
    if (Object.keys(errors).length > 0) {
      setErrors(validateRegistration(nextValues, { volunteer: true }))
    }
  }

  function handleChange(event) {
    const { checked, name, type, value } = event.target
    updateValues({
      ...values,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  function handleCategoryChange(event) {
    const { checked, value } = event.target
    const nextCategories = checked
      ? [...values.categories, value]
      : values.categories.filter((category) => category !== value)

    updateValues({ ...values, categories: nextCategories })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const nextErrors = validateRegistration(values, { volunteer: true })
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error('Please correct the highlighted fields.')
      return
    }

    setIsSubmitting(true)
    // Demo only: no account is created and no personal data is saved.
    await new Promise((resolve) => setTimeout(resolve, 500))
    toast.success(
      'Demo complete. Backend registration is not connected; no account was created.',
    )
    setValues(initialValues)
    setErrors({})
    setIsSubmitting(false)
  }

  return (
    <AuthLayout
      visualDescription="Offer your time and skills to neighbors looking for practical, everyday support."
      visualHeading="Your time and kindness can make someone's day better."
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Become a CareBridge Volunteer
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          Your time and kindness can make someone&apos;s day better.
        </p>
        <p className="mt-3 text-xs leading-5 text-secondary-text">
          Demo form only. Information will not be sent or saved.
        </p>
      </div>

      <Card as="form" onSubmit={handleSubmit} noValidate padding="lg">
        <div className="space-y-6">
          <RegistrationDetailsFields
            disabled={isSubmitting}
            errors={errors}
            onChange={handleChange}
            values={values}
          />

          <FormSection
            className="border-t border-border pt-5"
            description="Choose areas where you may be able to offer practical support."
            title="Volunteer Information"
          >
            <fieldset
              aria-describedby={
                errors.categories ? 'volunteer-categories-error' : undefined
              }
              aria-invalid={Boolean(errors.categories)}
              className="sm:col-span-2"
              disabled={isSubmitting}
            >
              <legend className="text-sm font-medium text-main-text">
                Assistance Categories
                <span aria-hidden="true" className="ml-1 text-red-700">
                  *
                </span>
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {assistanceCategories.map((category) => (
                  <label
                    className="flex min-h-11 items-center gap-2 rounded-control border border-border px-3 text-sm text-main-text transition-colors hover:bg-background"
                    key={category}
                  >
                    <input
                      checked={values.categories.includes(category)}
                      className="size-4 accent-primary"
                      name="categories"
                      onChange={handleCategoryChange}
                      type="checkbox"
                      value={category}
                    />
                    {category}
                  </label>
                ))}
              </div>
              {errors.categories && (
                <p
                  className="mt-1 text-sm text-red-700"
                  id="volunteer-categories-error"
                  role="alert"
                >
                  {errors.categories}
                </p>
              )}
            </fieldset>

            <Select
              disabled={isSubmitting}
              error={errors.availability}
              label="Availability"
              name="availability"
              onChange={handleChange}
              required
              value={values.availability}
            >
              <option disabled value="">
                Select your availability
              </option>
              {availabilityOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>

            <Textarea
              className="sm:col-span-2"
              disabled={isSubmitting}
              hint="Optional. Keep your introduction brief and avoid sensitive information."
              label="Short Introduction"
              name="introduction"
              onChange={handleChange}
              rows={4}
              value={values.introduction}
            />
          </FormSection>

          <div className="border-t border-border pt-5">
            <TermsCheckbox
              checked={values.acceptTerms}
              disabled={isSubmitting}
              error={errors.acceptTerms}
              id="volunteer-registration-terms"
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button
            as={Link}
            className="w-full sm:w-auto"
            disabled={isSubmitting}
            to="/register"
            variant="outline"
          >
            Back to Role Selection
          </Button>
          <Button
            className="w-full sm:w-auto"
            disabled={isSubmitting}
            loading={isSubmitting}
            loadingLabel="Creating demo"
            size="lg"
            type="submit"
          >
            Create Account
          </Button>
        </div>
      </Card>
    </AuthLayout>
  )
}

export default VolunteerRegistrationPage
