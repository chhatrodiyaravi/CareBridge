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
  const [values, setValues] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { checked, name, type, value } = event.target
    const nextValue = type === 'checkbox' ? checked : value
    setValues((currentValues) => ({ ...currentValues, [name]: nextValue }))

    if (errors[name]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]:
          name === 'email'
            ? isValidEmail(nextValue)
              ? ''
              : 'Enter a valid admin email address.'
            : nextValue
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
    try {
      const user = await signIn({
        email: values.email.trim(),
        password: values.password,
        rememberMe: values.rememberMe,
      })
      if (user.role !== 'admin') {
        toast.error('This account does not have administrator access.')
        navigate(
          user.role === 'volunteer'
            ? '/volunteer/dashboard'
            : '/user/dashboard',
          { replace: true },
        )
        return
      }
      toast.success('Welcome to CareBridge administration.')
      navigate('/admin/dashboard', { replace: true })
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      imageUrl=""
      visualDescription="Sign in with an administrator account to manage the CareBridge platform."
      visualHeading="Platform administration"
      visualIcon={ShieldCheck}
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Administrator Login
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          Use your registered administrator credentials.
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
        <label className="mt-5 flex items-center gap-2 text-sm text-main-text">
          <input
            checked={values.rememberMe}
            className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            disabled={isSubmitting}
            name="rememberMe"
            onChange={handleChange}
            type="checkbox"
          />
          Remember me
        </label>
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
