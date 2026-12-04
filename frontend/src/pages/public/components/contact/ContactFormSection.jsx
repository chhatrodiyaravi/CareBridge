import { useState } from 'react'
import toast from 'react-hot-toast'
import { Check, Info } from 'lucide-react'
import { contactInquiryTypes } from '../../../../data/contactPageData.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import Button from '../../../../components/ui/Button.jsx'
import Card from '../../../../components/ui/Card.jsx'
import Input from '../../../../components/ui/Input.jsx'
import SectionHeading from '../../../../components/ui/SectionHeading.jsx'
import Select from '../../../../components/ui/Select.jsx'
import Textarea from '../../../../components/ui/Textarea.jsx'

const initialFormValues = {
  fullName: '',
  email: '',
  subject: '',
  inquiryType: '',
  message: '',
  demoAcknowledged: false,
}

function getFieldError(field, value) {
  if (field === 'fullName') {
    if (value.trim().length < 2) {
      return 'Please enter at least 2 characters.'
    }

    return value.trim().length > 100 ? 'Use no more than 100 characters.' : ''
  }

  if (field === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Enter a valid email address.'
    }

    return value.length > 254 ? 'Use no more than 254 characters.' : ''
  }

  if (field === 'subject') {
    if (value.trim().length < 3) {
      return 'Enter a subject with at least 3 characters.'
    }

    return value.trim().length > 120 ? 'Use no more than 120 characters.' : ''
  }

  if (field === 'inquiryType') {
    return contactInquiryTypes.includes(value)
      ? ''
      : 'Choose an inquiry type.'
  }

  if (field === 'message') {
    if (value.trim().length < 10) {
      return 'Please enter at least 10 characters.'
    }

    return value.length > 1000 ? 'Message must be 1000 characters or fewer.' : ''
  }

  if (field === 'demoAcknowledged') {
    return value
      ? ''
      : 'Please acknowledge that this demo form does not send or store inquiries.'
  }

  return ''
}

function validateForm(values) {
  return Object.keys(values).reduce((validationErrors, field) => {
    const error = getFieldError(field, values[field])

    if (error) {
      validationErrors[field] = error
    }

    return validationErrors
  }, {})
}

function ContactFormSection() {
  const [values, setValues] = useState(initialFormValues)
  const [errors, setErrors] = useState({})
  const [submissionNotice, setSubmissionNotice] = useState('')

  function handleChange(event) {
    const { checked, name, type, value } = event.target
    const nextValue = type === 'checkbox' ? checked : value
    setSubmissionNotice('')

    setValues((currentValues) => ({
      ...currentValues,
      [name]: nextValue,
    }))

    if (errors[name]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]: getFieldError(name, nextValue),
      }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      toast.error('Please correct the highlighted fields before submitting.')
      return
    }

    const notice =
      'This demo form is not connected. Your inquiry was not sent or stored.'
    setSubmissionNotice(notice)
    toast.error(notice)
  }

  return (
    <section
      className="bg-white px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20"
      id="contact-form"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading
            className="mb-7"
            description="Preview the inquiry form and its validation. Submissions are not delivered."
            title="Contact Form Demo"
          />
        </Reveal>
        <Reveal delay={0.05}>
          <Card className="mb-5 flex items-start gap-3 bg-soft-green/60" padding="md">
            <Info
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
            />
            <p className="text-sm leading-6 text-main-text">
              This frontend demo validates your entries, but no email or contact
              API is configured. Submissions will not be sent or saved.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card
            as="form"
            id="contact-inquiry-form"
            onSubmit={handleSubmit}
            noValidate
            padding="lg"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                autoComplete="name"
                error={errors.fullName}
                label="Full Name"
                maxLength={100}
                name="fullName"
                onChange={handleChange}
                required
                value={values.fullName}
              />
              <Input
                autoComplete="email"
                error={errors.email}
                label="Email Address"
                maxLength={254}
                name="email"
                onChange={handleChange}
                required
                type="email"
                value={values.email}
              />
              <Input
                error={errors.subject}
                label="Subject"
                maxLength={120}
                name="subject"
                onChange={handleChange}
                placeholder="Briefly describe your question"
                required
                value={values.subject}
              />
              <Select
                error={errors.inquiryType}
                label="Inquiry Type"
                name="inquiryType"
                onChange={handleChange}
                required
                value={values.inquiryType}
              >
                <option disabled value="">
                  Select an inquiry type
                </option>
                {contactInquiryTypes.map((inquiryType) => (
                  <option key={inquiryType} value={inquiryType}>
                    {inquiryType}
                  </option>
                ))}
              </Select>
              <Textarea
                className="sm:col-span-2"
                error={errors.message}
                hint="Please do not include passwords or sensitive information."
                label="Message"
                maxLength={1000}
                minLength={10}
                name="message"
                onChange={handleChange}
                required
                rows={5}
                value={values.message}
              />
            </div>
            <p
              aria-live="polite"
              className="mt-1 text-right text-xs text-secondary-text"
            >
              {values.message.length}/1000 characters
            </p>

            <div className="mt-5">
              <div className="flex items-start gap-3">
                <input
                  aria-describedby={
                    errors.demoAcknowledged
                      ? 'contact-demo-acknowledgment-error'
                      : undefined
                  }
                  aria-invalid={Boolean(errors.demoAcknowledged)}
                  checked={values.demoAcknowledged}
                  className="mt-1 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  id="contact-demo-acknowledgment"
                  name="demoAcknowledged"
                  onChange={handleChange}
                  required
                  type="checkbox"
                />
                <label
                  className="text-sm leading-6 text-main-text"
                  htmlFor="contact-demo-acknowledgment"
                >
                  I understand this demo form does not send or store my inquiry.
                </label>
              </div>
              {errors.demoAcknowledged && (
                <p
                  className="mt-1 text-sm text-red-700"
                  id="contact-demo-acknowledgment-error"
                  role="alert"
                >
                  {errors.demoAcknowledged}
                </p>
              )}
            </div>

            {submissionNotice && (
              <p
                className="mt-5 rounded-control border border-accent/50 bg-accent/10 p-3 text-sm leading-6 text-main-text"
                role="alert"
              >
                {submissionNotice}
              </p>
            )}

            <div className="mt-7">
              <Button
                size="lg"
                type="submit"
              >
                Validate Demo Form
                <Check aria-hidden="true" className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default ContactFormSection
