import { useState } from 'react'
import toast from 'react-hot-toast'
import { Send, ShieldCheck } from 'lucide-react'
import { contactSubjectOptions } from '../../../../data/contactPageData.js'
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
  message: '',
  consent: false,
}

function getFieldError(field, value) {
  if (field === 'fullName') {
    return value.trim().length < 2
      ? 'Please enter at least 2 characters.'
      : ''
  }

  if (field === 'email') {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? ''
      : 'Enter a valid email address.'
  }

  if (field === 'subject') {
    return value ? '' : 'Please select a subject.'
  }

  if (field === 'message') {
    if (value.trim().length < 10) {
      return 'Please enter at least 10 characters.'
    }

    return value.length > 1000 ? 'Message must be 1000 characters or fewer.' : ''
  }

  if (field === 'consent') {
    return value ? '' : 'Consent is required to continue.'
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
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { checked, name, type, value } = event.target
    const nextValue = type === 'checkbox' ? checked : value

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

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const validationErrors = validateForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      toast.error('Please correct the highlighted fields before submitting.')
      return
    }

    setIsSubmitting(true)

    // Frontend demo only. Backend/email integration will be added later; this
    // flow does not send or store the visitor's message.
    await new Promise((resolve) => setTimeout(resolve, 500))
    toast.success('Demo complete. No message was sent or stored.')
    setValues(initialFormValues)
    setErrors({})
    setIsSubmitting(false)
  }

  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading
            className="mb-7"
            description="Fill out the form below and let us know how we can help."
            title="Send Us a Message"
          />
        </Reveal>
        <Reveal delay={0.05}>
          <Card className="mb-5 flex items-start gap-3 bg-soft-green/60" padding="md">
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
            />
            <p className="text-sm leading-6 text-main-text">
              Demo form only: your information will not be sent or stored.
              Backend and email integration will be added later.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card as="form" onSubmit={handleSubmit} noValidate padding="lg">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                autoComplete="name"
                disabled={isSubmitting}
                error={errors.fullName}
                label="Full Name"
                name="fullName"
                onChange={handleChange}
                required
                value={values.fullName}
              />
              <Input
                autoComplete="email"
                disabled={isSubmitting}
                error={errors.email}
                label="Email Address"
                name="email"
                onChange={handleChange}
                required
                type="email"
                value={values.email}
              />
              <Select
                className="sm:col-span-2"
                disabled={isSubmitting}
                error={errors.subject}
                label="Subject"
                name="subject"
                onChange={handleChange}
                required
                value={values.subject}
              >
                <option disabled value="">
                  Select a subject
                </option>
                {contactSubjectOptions.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </Select>
              <Textarea
                className="sm:col-span-2"
                disabled={isSubmitting}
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
                    errors.consent ? 'contact-consent-error' : undefined
                  }
                  aria-invalid={Boolean(errors.consent)}
                  checked={values.consent}
                  className="mt-1 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  disabled={isSubmitting}
                  id="contact-consent"
                  name="consent"
                  onChange={handleChange}
                  required
                  type="checkbox"
                />
                <label
                  className="text-sm leading-6 text-main-text"
                  htmlFor="contact-consent"
                >
                  I agree to have my information used to respond to my inquiry.
                </label>
              </div>
              {errors.consent && (
                <p
                  className="mt-1 text-sm text-red-700"
                  id="contact-consent-error"
                  role="alert"
                >
                  {errors.consent}
                </p>
              )}
            </div>

            <div className="mt-7">
              <Button
                disabled={isSubmitting}
                loading={isSubmitting}
                loadingLabel="Sending"
                size="lg"
                type="submit"
              >
                Send Message
                {!isSubmitting && (
                  <Send aria-hidden="true" className="h-4 w-4" />
                )}
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default ContactFormSection
