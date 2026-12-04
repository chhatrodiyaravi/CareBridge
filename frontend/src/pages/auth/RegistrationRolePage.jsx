import { useState } from 'react'
import { ArrowRight, HeartHandshake, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import RoleSelectionCard from '../../components/auth/RoleSelectionCard.jsx'
import Button from '../../components/ui/Button.jsx'

const registrationRoles = [
  {
    title: 'I Need Help',
    description: 'Request practical assistance from community volunteers.',
    icon: UserRound,
    value: 'user',
  },
  {
    title: 'I Want to Help',
    description: 'Offer your time and support people in your community.',
    icon: HeartHandshake,
    value: 'volunteer',
  },
]

function RegistrationRolePage() {
  const [selectedRole, setSelectedRole] = useState('user')
  const navigate = useNavigate()

  function continueToRegistration() {
    navigate(
      selectedRole === 'volunteer' ? '/register/volunteer' : '/register/user',
    )
  }

  return (
    <AuthLayout visualHeading="Find your place in a community that cares.">
      <div className="mb-7">
        <h1 className="text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Join the CareBridge Community
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          Create your account and become part of a community built around
          helping each other.
        </p>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-main-text">
          Choose your account type
        </legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {registrationRoles.map((role) => (
            <RoleSelectionCard
              key={role.value}
              {...role}
              name="registrationRole"
              onChange={(event) => setSelectedRole(event.target.value)}
              required
              selected={selectedRole === role.value}
            />
          ))}
        </div>
      </fieldset>

      <Button
        className="mt-5 w-full"
        onClick={continueToRegistration}
        size="lg"
      >
        Continue as {selectedRole === 'volunteer' ? 'Volunteer' : 'User'}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>

      <p className="mt-6 text-center text-sm text-secondary-text">
        Already have an account?{' '}
        <Link
          className="font-medium text-primary hover:text-primary-dark"
          to="/login"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}

export default RegistrationRolePage
