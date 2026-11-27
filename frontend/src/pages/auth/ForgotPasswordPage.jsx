import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import { isValidEmail } from '../../utils/authValidation.js'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const nextEmail = event.target.value
    setEmail(nextEmail)

    if (error) {
      setError(
        isValidEmail(nextEmail) ? '' : 'Enter a valid email address.',
      )
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    if (!email.trim()) {
      setError('Email address is required.')
      toast.error('Please enter your email address.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Enter a valid email address.')
      toast.error('Please enter a valid email address.')
      return
    }

    setError('')
    setIsSubmitting(true)
    // Demo only: recovery delivery will be connected to the backend later.
    await new Promise((resolve) => setTimeout(resolve, 400))
    toast.success('Password recovery is not connected yet. No email was sent.')
    setIsSubmitting(false)
  }

  return (
    <AuthLayout
      visualDescription="We are building simple ways for neighbors to connect and support one another."
      visualHeading="A caring community is just a conversation away."
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Forgot Your Password?
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          Enter your registered email address to begin the password recovery
          process.
        </p>
      </div>

      <Card as="form" onSubmit={handleSubmit} noValidate padding="lg">
        <Input
          autoComplete="email"
          disabled={isSubmitting}
          error={error}
          label="Email Address"
          name="email"
          onChange={handleChange}
          required
          type="email"
          value={email}
        />
        <Button
          className="mt-6 w-full"
          disabled={isSubmitting}
          loading={isSubmitting}
          loadingLabel="Checking"
          size="lg"
          type="submit"
        >
          Continue
        </Button>
        <p className="mt-5 text-center text-sm text-secondary-text">
          Remembered your password?{' '}
          <Link
            className="font-medium text-primary hover:text-primary-dark"
            to="/login"
          >
            Back to Login
          </Link>
        </p>
      </Card>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
