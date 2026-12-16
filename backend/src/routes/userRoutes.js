import { Router } from 'express'
import {
  getDashboard,
  getProfile,
  updateProfile,
} from '../controllers/userController.js'
import { authenticate } from '../middleware/authMiddleware.js'
import { authorizeRoles } from '../middleware/roleMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import { profileUpdateValidators } from '../validators/authValidators.js'

const router = Router()

router.use(authenticate, authorizeRoles('user'))
router.get('/dashboard', getDashboard)
router.get('/profile', getProfile)
router.put('/profile', profileUpdateValidators, validateRequest, updateProfile)

export default router
