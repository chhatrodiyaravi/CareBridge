import 'dotenv/config'
import { connectToDatabase } from './src/config/db.js'

const port = process.env.PORT || 5000

async function startServer() {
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
