import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import PasswordInput from '../../components/auth/PasswordInput.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
import { isValidEmail } from '../../utils/authValidation.js'

function AdminLoginPage() {
  const navigate = useNavigate()
  const { signIn } = useDemoSession()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))

    if (errors[name]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]:
          name === 'email'
            ? isValidEmail(value)
              ? ''
              : 'Enter a valid admin email address.'
            : value
              ? ''
              : 'Password is required.',
      }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const nextErrors = {}
    if (!values.email.trim()) {
      nextErrors.email = 'Admin email is required.'
    } else if (!isValidEmail(values.email)) {
      nextErrors.email = 'Enter a valid admin email address.'
    }
    if (!values.password) {
      nextErrors.password = 'Password is required.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      toast.error('Please correct the highlighted fields.')
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 400))
    signIn('admin')
    toast.success('Admin demo session started. No real authentication occurred.')
    setIsSubmitting(false)
    navigate('/admin/dashboard', { replace: true })
  }

  return (
    <AuthLayout
      imageUrl=""
      visualDescription="This demo sign-in does not verify credentials or provide real admin security."
      visualHeading="Platform administration"
      visualIcon={ShieldCheck}
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Administrator Login
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          Demo only. No credentials are verified or saved.
        </p>
      </div>

      <Card as="form" onSubmit={handleSubmit} noValidate padding="lg">
        <div className="space-y-5">
          <Input
            autoComplete="username"
            disabled={isSubmitting}
            error={errors.email}
            label="Admin Email"
            name="email"
            onChange={handleChange}
            required
            type="email"
            value={values.email}
          />
          <PasswordInput
            autoComplete="current-password"
            disabled={isSubmitting}
            error={errors.password}
            name="password"
            onChange={handleChange}
            required
            value={values.password}
          />
        </div>
        <Button
          className="mt-6 w-full"
          disabled={isSubmitting}
          loading={isSubmitting}
          loadingLabel="Checking"
          size="lg"
          type="submit"
        >
          Login
        </Button>
        <Link
          className="mt-5 block text-center text-sm font-medium text-primary hover:text-primary-dark"
          to="/"
        >
          Back to CareBridge
        </Link>
      </Card>
    </AuthLayout>
  )
}

export default AdminLoginPage
