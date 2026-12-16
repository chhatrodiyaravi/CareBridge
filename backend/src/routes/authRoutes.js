import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import {
  changePassword,
  getCurrentUser,
  login,
  logout,
  register,
} from '../controllers/authController.js'
import { authenticate } from '../middleware/authMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  changePasswordValidators,
  loginValidators,
  registerValidators,
} from '../validators/authValidators.js'

const router = Router()
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler(_req, res) {
    res.status(429).json({
      success: false,
      message: 'Too many login attempts. Please try again later.',
    })
  },
})

router.post('/register', registerValidators, validateRequest, register)
router.post('/login', loginLimiter, loginValidators, validateRequest, login)
router.post('/logout', logout)
router.get('/me', authenticate, getCurrentUser)
router.post(
  '/change-password',
  authenticate,
  changePasswordValidators,
  validateRequest,
  changePassword,
)

export default router
