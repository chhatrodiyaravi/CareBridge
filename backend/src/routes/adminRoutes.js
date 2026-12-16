import { Router } from 'express'
import {
  approveVolunteer,
  getVolunteerApplication,
  listAllVolunteers,
  listPendingVolunteers,
  listUsers,
  rejectVolunteer,
  updateUserStatus,
} from '../controllers/adminController.js'
import {
  getAdminService,
  listAdminServices,
} from '../controllers/serviceController.js'
import { getCurrentUser } from '../controllers/authController.js'
import { authenticate } from '../middleware/authMiddleware.js'
import { authorizeRoles } from '../middleware/roleMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  adminUserListValidators,
  adminVolunteerListValidators,
  approveVolunteerValidators,
  rejectVolunteerValidators,
  userStatusValidators,
  volunteerIdValidators,
} from '../validators/adminValidators.js'
import {
  adminServiceListValidators,
  serviceIdValidators,
} from '../validators/serviceValidators.js'

const router = Router()

router.use(authenticate, authorizeRoles('admin'))

router.get('/me', getCurrentUser)
router.get(
  '/services',
  adminServiceListValidators,
  validateRequest,
  listAdminServices,
)
router.get(
  '/services/:id',
  serviceIdValidators,
  validateRequest,
  getAdminService,
)
router.get('/users', adminUserListValidators, validateRequest, listUsers)
router.patch(
  '/users/:id/status',
  userStatusValidators,
  validateRequest,
  updateUserStatus,
)
router.get(
  '/volunteers/pending',
  adminVolunteerListValidators,
  validateRequest,
  listPendingVolunteers,
)
router.get(
  '/volunteers',
  adminVolunteerListValidators,
  validateRequest,
  listAllVolunteers,
)
router.get(
  '/volunteers/:id',
  volunteerIdValidators,
  validateRequest,
  getVolunteerApplication,
)
router.patch(
  '/volunteers/:id/approve',
  approveVolunteerValidators,
  validateRequest,
  approveVolunteer,
)
router.patch(
  '/volunteers/:id/reject',
  rejectVolunteerValidators,
  validateRequest,
  rejectVolunteer,
)

export default router
