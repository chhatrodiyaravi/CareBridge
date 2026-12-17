import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import RegistrationDetailsFields from '../../components/auth/RegistrationDetailsFields.jsx'
import TermsCheckbox from '../../components/auth/TermsCheckbox.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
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
  const { register } = useDemoSession()
  const navigate = useNavigate()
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
    try {
      await register({
        name: values.fullName.trim(),
        email: values.email.trim(),
        password: values.password,
        phone: values.phone.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        state: values.state.trim(),
        pincode: values.pinCode.trim(),
        role: 'user',
      })
      toast.success('Your CareBridge account is ready.')
      navigate('/user/dashboard', { replace: true })
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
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
            loadingLabel="Creating account"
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
