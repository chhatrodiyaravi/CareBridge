import { useState } from 'react'
import { HeartHandshake, UserRound } from 'lucide-react'
import toast from 'react-hot-toast'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import PasswordInput from '../../components/auth/PasswordInput.jsx'
import RoleSelectionCard from '../../components/auth/RoleSelectionCard.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
import { isValidEmail } from '../../utils/authValidation.js'

const initialValues = {
  email: '',
  password: '',
  role: 'user',
  rememberMe: false,
}

const loginRoles = [
  {
    title: 'I Need Help',
    description: 'Sign in to manage your assistance requests.',
    icon: UserRound,
    value: 'user',
  },
  {
    title: 'I Want to Help',
    description: 'Sign in to explore ways to support your community.',
    icon: HeartHandshake,
    value: 'volunteer',
  },
]

function LoginPage() {
  const [searchParams] = useSearchParams()
  const { signIn } = useDemoSession()
  const [values, setValues] = useState(() => ({
    ...initialValues,
    role: searchParams.get('role') === 'volunteer' ? 'volunteer' : 'user',
  }))
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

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
    try {
      const user = await signIn({
        email: values.email.trim(),
        password: values.password,
        rememberMe: values.rememberMe,
      })
      if (user.role !== values.role) {
        toast(`Signed in to your ${user.role} account.`)
      } else {
        toast.success('Welcome back to CareBridge.')
      }
      const dashboard =
        user.role === 'admin'
          ? '/admin/dashboard'
          : user.role === 'volunteer'
            ? '/volunteer/dashboard'
            : '/user/dashboard'
      const requestedPath =
        location.state?.from || searchParams.get('returnTo')
      navigate(
        requestedPath?.startsWith(`/${user.role}/`)
          ? requestedPath
          : dashboard,
        { replace: true },
      )
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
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
            Sign in as
          </legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {loginRoles.map((role) => (
              <RoleSelectionCard
                key={role.value}
                {...role}
                disabled={isSubmitting}
                name="role"
                onChange={handleChange}
                required
                selected={values.role === role.value}
              />
            ))}
          </div>
        </fieldset>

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
          className="mt-5 w-full"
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
