import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useUserDemo } from '../../context/UserDemoContext.jsx'
import { useServices } from '../../context/ServiceContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import Select from '../../components/ui/Select.jsx'
import Textarea from '../../components/ui/Textarea.jsx'
import { getTodayDateInputValue } from '../../utils/dateFormatting.js'

function getInitialValues(profile, serviceId) {
  return {
    serviceId: serviceId || '',
    preferredDate: '',
    preferredTime: '',
    description: '',
    address: profile?.address || '',
    city: profile?.city || '',
    state: profile?.state || '',
    pinCode: profile?.pinCode || '',
  }
}

function validateRequest(values) {
  const errors = {}
  if (!values.serviceId) {
    errors.serviceId = 'Choose an available service.'
  }
  if (!values.preferredDate) {
    errors.preferredDate = 'Choose a preferred date.'
  } else if (values.preferredDate < getTodayDateInputValue()) {
    errors.preferredDate = 'Choose today or a future date.'
  }
  if (!['Morning', 'Afternoon', 'Evening'].includes(values.preferredTime)) {
    errors.preferredTime = 'Choose a preferred time of day.'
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
  return errors
}

function CreateRequestPage() {
  const { profile, addRequest, loading: userLoading, error: userError, refresh } = useUserDemo()
  const { services, loading: servicesLoading, error: servicesError, refresh: refreshServices } = useServices()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [values, setValues] = useState(() =>
    getInitialValues(profile, searchParams.get('service')),
  )
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (profile) {
        setValues((current) => ({
          ...current,
          address: current.address || profile.address,
          city: current.city || profile.city,
          state: current.state || profile.state,
          pinCode: current.pinCode || profile.pinCode,
        }))
      }
    }, 0)
    return () => window.clearTimeout(timer)
  }, [profile])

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
    try {
      const request = await addRequest(values)
      toast.success('Your service request has been submitted.')
      navigate(`/user/requests/${request.id}`)
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (userLoading || servicesLoading || userError || servicesError) {
    return (
      <DashboardPageContent className="max-w-4xl">
        <ApiState
          error={userError || servicesError}
          loading={userLoading || servicesLoading}
          onRetry={() => {
            refresh()
            refreshServices()
          }}
        />
      </DashboardPageContent>
    )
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
              <Select
                error={errors.serviceId}
                label="Service"
                name="serviceId"
                onChange={handleChange}
                required
                value={values.serviceId}
                wrapperClassName="sm:col-span-2"
              >
                <option value="">Choose a service</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title}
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
              <Select
                error={errors.preferredTime}
                label="Preferred Time of Day"
                name="preferredTime"
                onChange={handleChange}
                required
                value={values.preferredTime}
              >
                <option value="">Choose a time</option>
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
              </Select>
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
              Share where the assistance is needed. This information is sent to
              the backend with your request.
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
            loadingLabel="Submitting request"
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
