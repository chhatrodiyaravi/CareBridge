import { HandHeart, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import RoleSelectionCard from '../../components/auth/RoleSelectionCard.jsx'

const registrationRoles = [
  {
    title: 'Request Help',
    description:
      'Create an account to request practical assistance from caring volunteers.',
    action: 'Register as User',
    icon: HandHeart,
    to: '/register/user',
  },
  {
    title: 'Become a Volunteer',
    description:
      'Join our community and help people with everyday assistance.',
    action: 'Register as Volunteer',
    icon: HeartHandshake,
    to: '/register/volunteer',
  },
]

function RegistrationRolePage() {
  return (
    <AuthLayout visualHeading="Find your place in a community that cares.">
      <div className="mb-7">
        <h1 className="text-2xl font-semibold tracking-tight text-main-text sm:text-3xl">
          Join the CareBridge Community
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          Choose how you would like to be part of a more helpful community.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {registrationRoles.map((role) => (
          <RoleSelectionCard key={role.to} {...role} />
        ))}
      </div>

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
