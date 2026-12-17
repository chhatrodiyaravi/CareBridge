import LoadingSpinner from '../ui/LoadingSpinner.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'

function ApiState({ loading, error, onRetry, className = '' }) {
  if (loading) {
    return (
      <div className={`flex min-h-48 items-center justify-center ${className}`}>
        <LoadingSpinner label="Loading live CareBridge data" size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <Card
        aria-live="polite"
        className={`text-center ${className}`}
        padding="lg"
        role="alert"
      >
        <h2 className="font-semibold text-main-text">
          Could not load CareBridge data
        </h2>
        <p className="mt-2 text-sm text-secondary-text">{error}</p>
        {onRetry && (
          <Button className="mt-4" onClick={onRetry} variant="outline">
            Try Again
          </Button>
        )}
      </Card>
    )
  }

  return null
}

export default ApiState
