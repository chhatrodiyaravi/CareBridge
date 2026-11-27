import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import PasswordInput from '../../components/auth/PasswordInput.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import { isValidEmail } from '../../utils/authValidation.js'

const initialValues = {
  email: '',
  password: '',
  role: 'user',
  rememberMe: false,
}

function LoginPage() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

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
        [name]:
          name === 'email'
            ? isValidEmail(nextValue)
              ? ''
              : 'Enter a valid email address.'
            : nextValue
              ? ''
              : 'This field is required.',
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
      nextErrors.email = 'Email address is required.'
    } else if (!isValidEmail(values.email)) {
      nextErrors.email = 'Enter a valid email address.'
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
    // Demo only: no credentials are checked or saved.
    await new Promise((resolve) => setTimeout(resolve, 450))
    toast.success('Demo sign-in only. No real authentication occurred.')
    setIsSubmitting(false)
    navigate(values.role === 'volunteer' ? '/volunteer/dashboard' : '/user/dashboard')
  }

  return (
    <AuthLayout
      visualDescription="Sign in to find practical support or offer a helping hand in your community."
      visualHeading="A stronger community starts with connection."
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Welcome Back to CareBridge
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          Sign in to continue connecting with your community.
        </p>
      </div>

      <Card as="form" onSubmit={handleSubmit} noValidate padding="lg">
        <div className="space-y-5">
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

        <fieldset className="mt-5">
          <legend className="text-sm font-medium text-main-text">
            Continue as
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {[
              { label: 'User', value: 'user' },
              { label: 'Volunteer', value: 'volunteer' },
            ].map((role) => (
              <label
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-control border px-3 text-sm transition-colors ${
                  values.role === role.value
                    ? 'border-primary bg-soft-green text-primary-dark'
                    : 'border-border bg-white text-main-text hover:bg-background'
                }`}
                key={role.value}
              >
                <input
                  checked={values.role === role.value}
                  className="size-4 accent-primary"
                  disabled={isSubmitting}
                  name="role"
                  onChange={handleChange}
                  required
                  type="radio"
                  value={role.value}
                />
                {role.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-secondary-text">
            <input
              checked={values.rememberMe}
              className="size-4 accent-primary"
              disabled={isSubmitting}
              name="rememberMe"
              onChange={handleChange}
              type="checkbox"
            />
            Remember me
          </label>
          <Link
            className="text-sm font-medium text-primary hover:text-primary-dark"
            to="/forgot-password"
          >
            Forgot Password?
          </Link>
        </div>

        <Button
          className="mt-6 w-full"
          disabled={isSubmitting}
          loading={isSubmitting}
          loadingLabel="Signing in"
          size="lg"
          type="submit"
        >
          Login
        </Button>
        <p className="mt-5 text-center text-sm text-secondary-text">
          Don&apos;t have an account?{' '}
          <Link
            className="font-medium text-primary hover:text-primary-dark"
            to="/register"
          >
            Create an account
          </Link>
        </p>
      </Card>
    </AuthLayout>
  )
}

export default LoginPage
