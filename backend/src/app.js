import cors from 'cors'
import cookieParser from 'cookie-parser'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import { validateAuthConfig } from './config/auth.js'
import { validateProductionConfig } from './config/deployment.js'
import { connectToDatabase } from './config/db.js'
import adminRoutes from './routes/adminRoutes.js'
import authRoutes from './routes/authRoutes.js'
import healthRoutes from './routes/healthRoutes.js'
import errorHandler from './middleware/errorHandler.js'
import { validateRequestOrigin } from './middleware/originMiddleware.js'
import userRoutes from './routes/userRoutes.js'
import uploadRoutes from './routes/uploadRoutes.js'
import volunteerRoutes from './routes/volunteerRoutes.js'
import serviceRoutes from './routes/serviceRoutes.js'
import requestRoutes from './routes/requestRoutes.js'
import notificationRoutes from './routes/notificationRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'

validateAuthConfig()
validateProductionConfig()

const app = express()
const frontendOrigin = new URL(
  process.env.FRONTEND_URL || 'http://localhost:5173',
).origin

app.use(helmet())
app.use(cors({ origin: frontendOrigin, credentials: true }))
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(validateRequestOrigin)
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler(_req, res) {
      res.status(429).json({
        success: false,
        message: 'Too many requests. Please try again later.',
      })
    },
  }),
)

app.use('/api', healthRoutes)
app.use('/api', async (_req, _res, next) => {
  await connectToDatabase()
  return next()
})
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/users', userRoutes)
app.use('/api/volunteers', volunteerRoutes)
app.use('/api/uploads', uploadRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/requests', requestRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/reviews', reviewRoutes)

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  })
})

app.use(errorHandler)

export default app
