import 'dotenv/config'
import { validateAuthConfig } from './src/config/auth.js'
import { connectToDatabase } from './src/config/db.js'

const port = process.env.PORT || 5000

function validateProductionConfig() {
  if (process.env.NODE_ENV !== 'production') {
    return
  }

  const frontendUrl = process.env.FRONTEND_URL
  if (!frontendUrl) {
    throw new Error('FRONTEND_URL is required in production.')
  }

  let parsedFrontendUrl
  try {
    parsedFrontendUrl = new URL(frontendUrl)
  } catch {
    throw new Error('FRONTEND_URL must be a valid HTTPS origin in production.')
  }

  if (
    parsedFrontendUrl.protocol !== 'https:' ||
    parsedFrontendUrl.pathname !== '/' ||
    parsedFrontendUrl.search ||
    parsedFrontendUrl.hash
  ) {
    throw new Error('FRONTEND_URL must be a valid HTTPS origin in production.')
  }

  const cloudinaryVariables = [
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
  ]
  const missingCloudinaryVariables = cloudinaryVariables.filter(
    (name) => !process.env[name],
  )

  if (missingCloudinaryVariables.length > 0) {
    throw new Error(
      `Missing required production configuration: ${missingCloudinaryVariables.join(', ')}.`,
    )
  }
}

async function startServer() {
  validateAuthConfig()
  validateProductionConfig()
  const { default: app } = await import('./src/app.js')
  await connectToDatabase()

  const server = app.listen(port, () => {
    console.log(`CareBridge API listening on port ${port}`)
  })

  function shutdown(error, exitCode = 0) {
    if (error) {
      console.error('Fatal process error; shutting down.', error)
    }

    server.close(() => process.exit(exitCode))
    const shutdownTimeout = setTimeout(() => process.exit(1), 10_000)
    shutdownTimeout.unref()
  }

  process.on('uncaughtException', (error) => shutdown(error, 1))
  process.on('unhandledRejection', (reason) => {
    shutdown(
      reason instanceof Error ? reason : new Error(String(reason)),
      1,
    )
  })
  process.on('SIGTERM', () => shutdown())
}

startServer().catch((error) => {
  console.error('Server startup failed:', error.message)
  process.exit(1)
})
