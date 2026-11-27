import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl items-center px-4 py-12 sm:px-6">
      <Card className="w-full text-center" padding="lg">
        <h1 className="text-2xl font-semibold text-main-text">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-6 text-secondary-text">
          The page you are looking for may have moved or no longer exists.
        </p>
        <Button as={Link} className="mt-6" to="/">
          Back to Home
        </Button>
      </Card>
    </section>
  )
}

export default NotFoundPage
