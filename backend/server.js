import 'dotenv/config'
import app from './src/app.js'
import { validateAuthConfig } from './src/config/auth.js'
import { connectToDatabase } from './src/config/db.js'

const port = process.env.PORT || 5000

async function startServer() {
  validateAuthConfig()
  await connectToDatabase()

  app.listen(port, () => {
    console.log(`CareBridge API listening on port ${port}`)
  })
}

startServer().catch((error) => {
  console.error('Server startup failed:', error.message)
  process.exit(1)
})
