import { Router } from 'express'
import { authenticate } from '../middleware/authMiddleware.js'
import {
  authorizeRoles,
  requireApprovedVolunteer,
} from '../middleware/roleMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  getVolunteerDashboard,
  getVolunteerProfile,
  getVolunteerStatus,
  submitVolunteerApplication,
  updateVolunteerAvailability,
  updateVolunteerProfile,
} from '../controllers/volunteerController.js'
import {
  applicationValidators,
  availabilityValidatorsOnly,
  volunteerProfileValidators,
} from '../validators/volunteerValidators.js'

const router = Router()

router.use(authenticate, authorizeRoles('volunteer'))
router.get('/profile', getVolunteerProfile)
router.put(
  '/profile',
  volunteerProfileValidators,
  validateRequest,
  updateVolunteerProfile,
)
router.post(
  '/application',
  applicationValidators,
  validateRequest,
  submitVolunteerApplication,
)
router.get('/status', getVolunteerStatus)
router.put(
  '/availability',
  availabilityValidatorsOnly,
  validateRequest,
  updateVolunteerAvailability,
)
router.get('/dashboard', requireApprovedVolunteer, getVolunteerDashboard)

export default router
