import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import { userServiceCategories } from '../../data/user/serviceCategories.js'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import Select from '../../components/ui/Select.jsx'
import Textarea from '../../components/ui/Textarea.jsx'
import { getTodayDateInputValue } from '../../utils/dateFormatting.js'

function getInitialValues(profile, categoryId) {
  return {
    title: '',
    categoryId: userServiceCategories.some(
      (category) => category.requestCategory === categoryId,
    )
      ? categoryId
      : '',
    preferredDate: '',
    preferredTime: '',
    description: '',
    address: profile.address,
    city: profile.city,
    state: profile.state,
    pinCode: profile.pinCode,
    additionalNotes: '',
  }
}

function validateRequest(values) {
  const errors = {}
  if (values.title.trim().length < 3) {
    errors.title = 'Enter a short title (at least 3 characters).'
  } else if (values.title.trim().length > 80) {
    errors.title = 'Use no more than 80 characters.'
  }
  if (!values.categoryId) {
    errors.categoryId = 'Choose an assistance category.'
  }
  if (!values.preferredDate) {
    errors.preferredDate = 'Choose a preferred date.'
  } else if (values.preferredDate < getTodayDateInputValue()) {
    errors.preferredDate = 'Choose today or a future date.'
  }
  if (!values.preferredTime) {
    errors.preferredTime = 'Choose a preferred time.'
  }
  if (values.description.trim().length < 10) {
    errors.description = 'Describe the assistance needed in at least 10 characters.'
  } else if (values.description.trim().length > 1000) {
    errors.description = 'Use no more than 1000 characters.'
  }
  if (!values.address.trim()) {
    errors.address = 'Enter the address where help is needed.'
  }
  if (!values.city.trim()) {
    errors.city = 'Enter a city.'
  }
  if (!values.state.trim()) {
    errors.state = 'Enter a state.'
  }
  if (!/^\d{6}$/.test(values.pinCode.trim())) {
    errors.pinCode = 'Enter a 6-digit PIN code.'
  }
  if (values.additionalNotes.length > 500) {
    errors.additionalNotes = 'Use no more than 500 characters.'
  }
  return errors
}

function CreateRequestPage() {
  const { profile, addRequest } = useUserDemo()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [values, setValues] = useState(() =>
    getInitialValues(profile, searchParams.get('category')),
  )
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    if (Object.keys(errors).length > 0) {
      setErrors(validateRequest(nextValues))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) {
      return
    }

    const nextErrors = validateRequest(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      toast.error('Please correct the highlighted fields.')
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 400))
    const request = addRequest(values)
    toast.success(
      `Demo request ${request.id} was added in memory. It was not sent to a service.`,
    )
    navigate(`/user/requests/${request.id}`)
  }

  return (
    <DashboardPageContent className="max-w-4xl">
      <div>
        <h2 className="text-xl font-semibold text-main-text">
          Tell us what assistance would help
        </h2>
        <p className="mt-1 text-sm leading-6 text-secondary-text">
          Add the details a volunteer needs to understand your request. Please
          do not include passwords, payment details or other sensitive
          information.
        </p>
        <p className="mt-2 text-xs text-secondary-text">
          Frontend demo only. This request stays in the current page session and
          is not sent or stored.
        </p>
      </div>

      <Card as="form" noValidate onSubmit={handleSubmit}>
        <div className="space-y-8">
          <section aria-labelledby="request-details-heading">
            <h3
              className="text-base font-semibold text-main-text"
              id="request-details-heading"
            >
              Request Details
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <Input
                error={errors.title}
                label="Request Title"
                maxLength={80}
                name="title"
                onChange={handleChange}
                placeholder="For example, grocery pickup"
                required
                value={values.title}
                wrapperClassName="sm:col-span-2"
              />
              <Select
                error={errors.categoryId}
                label="Assistance Category"
                name="categoryId"
                onChange={handleChange}
                required
                value={values.categoryId}
                wrapperClassName="sm:col-span-2"
              >
                <option value="">Choose a category</option>
                {userServiceCategories.map((category) => (
                  <option
                    key={category.requestCategory}
                    value={category.requestCategory}
                  >
                    {category.title}
                  </option>
                ))}
              </Select>
              <Input
                error={errors.preferredDate}
                label="Preferred Date"
                min={getTodayDateInputValue()}
                name="preferredDate"
                onChange={handleChange}
                required
                type="date"
                value={values.preferredDate}
              />
              <Input
                error={errors.preferredTime}
                label="Preferred Time"
                name="preferredTime"
                onChange={handleChange}
                required
                type="time"
                value={values.preferredTime}
              />
              <Textarea
                error={errors.description}
                label="Describe the Help You Need"
                maxLength={1000}
                name="description"
                onChange={handleChange}
                placeholder="Share the practical details a volunteer should know."
                required
                value={values.description}
                wrapperClassName="sm:col-span-2"
              />
            </div>
          </section>

          <section
            aria-labelledby="request-location-heading"
            className="border-t border-border pt-6"
          >
            <h3
              className="text-base font-semibold text-main-text"
              id="request-location-heading"
            >
              Where Help Is Needed
            </h3>
            <p className="mt-1 text-sm text-secondary-text">
              The location information is only for this frontend demo.
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <Input
                autoComplete="street-address"
                error={errors.address}
                label="Address"
                name="address"
                onChange={handleChange}
                required
                value={values.address}
                wrapperClassName="sm:col-span-2"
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
              <Textarea
                error={errors.additionalNotes}
                label="Additional Notes (Optional)"
                maxLength={500}
                name="additionalNotes"
                onChange={handleChange}
                placeholder="Add any other practical details."
                value={values.additionalNotes}
                wrapperClassName="sm:col-span-2"
              />
            </div>
          </section>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
          <Button
            disabled={isSubmitting}
            onClick={() => navigate('/user/requests')}
            type="button"
            variant="outline"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            loadingLabel="Submitting demo request"
            size="lg"
            type="submit"
          >
            Submit Request
          </Button>
        </div>
      </Card>
    </DashboardPageContent>
  )
}

export default CreateRequestPage
