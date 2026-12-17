import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import FormSection from '../../components/auth/FormSection.jsx'
import RegistrationDetailsFields from '../../components/auth/RegistrationDetailsFields.jsx'
import TermsCheckbox from '../../components/auth/TermsCheckbox.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
import Select from '../../components/ui/Select.jsx'
import Textarea from '../../components/ui/Textarea.jsx'
import { validateRegistration } from '../../utils/registrationValidation.js'
import {
  submitVolunteerApplication,
  updateVolunteerAvailability,
} from '../../services/volunteerService.js'

const assistanceCategories = [
  { value: 'grocery', label: 'Grocery Assistance' },
  { value: 'transportation', label: 'Transportation' },
  { value: 'elderly-care', label: 'Elderly Care' },
  { value: 'other', label: 'Other Community Help' },
]

const availabilityOptions = ['Weekdays', 'Weekends', 'Flexible']
const daysByAvailability = {
  Weekdays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  Weekends: ['Saturday', 'Sunday'],
  Flexible: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ],
}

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
  const { register } = useDemoSession()
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [accountCreated, setAccountCreated] = useState(false)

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
    let hasCreatedAccount = accountCreated
    try {
      if (!hasCreatedAccount) {
        await register({
          name: values.fullName.trim(),
          email: values.email.trim(),
          password: values.password,
          phone: values.phone.trim(),
          address: values.address.trim(),
          city: values.city.trim(),
          state: values.state.trim(),
          pincode: values.pinCode.trim(),
          role: 'volunteer',
        })
        hasCreatedAccount = true
        setAccountCreated(true)
      }

      await submitVolunteerApplication({
        bio: values.introduction.trim(),
        skills: values.categories,
        serviceLocation: {
          city: values.city.trim(),
          state: values.state.trim(),
          pincode: values.pinCode.trim(),
        },
      })
      await updateVolunteerAvailability({
        days: daysByAvailability[values.availability],
      })
      toast.success('Your volunteer application has been submitted for review.')
      navigate('/volunteer/dashboard', { replace: true })
    } catch (requestError) {
      toast.error(
        hasCreatedAccount
          ? `Your account exists, but the volunteer application could not be completed: ${requestError.message}`
          : requestError.message,
      )
    } finally {
      setIsSubmitting(false)
    }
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
                    key={category.value}
                  >
                    <input
                      checked={values.categories.includes(category.value)}
                      className="size-4 accent-primary"
                      name="categories"
                      onChange={handleCategoryChange}
                      type="checkbox"
                      value={category.value}
                    />
                    {category.label}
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
              error={errors.introduction}
              hint="Share a brief introduction; at least 10 characters are required."
              label="Short Introduction"
              name="introduction"
              onChange={handleChange}
              required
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
            loadingLabel={accountCreated ? 'Submitting application' : 'Creating account'}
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
