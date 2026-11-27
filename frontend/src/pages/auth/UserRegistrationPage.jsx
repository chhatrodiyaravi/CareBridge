import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import RegistrationDetailsFields from '../../components/auth/RegistrationDetailsFields.jsx'
import TermsCheckbox from '../../components/auth/TermsCheckbox.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import { validateRegistration } from '../../utils/registrationValidation.js'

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
  acceptTerms: false,
}

function UserRegistrationPage() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { checked, name, type, value } = event.target
    const nextValues = {
      ...values,
      [name]: type === 'checkbox' ? checked : value,
    }

    setValues(nextValues)
    if (Object.keys(errors).length > 0) {
      setErrors(validateRegistration(nextValues))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const nextErrors = validateRegistration(values)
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
      visualDescription="Join CareBridge to connect with volunteers who want to make everyday life a little easier."
      visualHeading="A community is stronger when people can ask for help."
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Create Your Account
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          Join CareBridge and get connected with people ready to help.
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
          <div className="border-t border-border pt-5">
            <TermsCheckbox
              checked={values.acceptTerms}
              disabled={isSubmitting}
              error={errors.acceptTerms}
              id="user-registration-terms"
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

export default UserRegistrationPage
