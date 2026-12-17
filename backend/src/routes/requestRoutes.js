import { Router } from 'express'
import {
  acceptRequest,
  cancelRequest,
  completeRequest,
  createRequest,
  getRequestDetails,
  listAssignedRequests,
  listAvailableRequests,
  listMyRequests,
  releaseRequest,
  startRequest,
} from '../controllers/requestController.js'
import { authenticate } from '../middleware/authMiddleware.js'
import {
  authorizeRoles,
  requireApprovedVolunteer,
} from '../middleware/roleMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  availableRequestValidators,
  cancelRequestValidators,
  createRequestValidators,
  emptyBodyValidators,
  requestIdValidators,
  requestListValidators,
  releaseRequestValidators,
} from '../validators/requestValidators.js'

const router = Router()

router.use(authenticate)

router.get(
  '/my',
  authorizeRoles('user'),
  requestListValidators,
  validateRequest,
  listMyRequests,
)
router.get(
  '/available',
  requireApprovedVolunteer,
  availableRequestValidators,
  validateRequest,
  listAvailableRequests,
)
router.get(
  '/assigned',
  requireApprovedVolunteer,
  requestListValidators,
  validateRequest,
  listAssignedRequests,
)
router.post(
  '/',
  authorizeRoles('user'),
  createRequestValidators,
  validateRequest,
  createRequest,
)
router.patch(
  '/:id/cancel',
  authorizeRoles('user', 'admin'),
  cancelRequestValidators,
  validateRequest,
  cancelRequest,
)
router.patch(
  '/:id/accept',
  requireApprovedVolunteer,
  requestIdValidators,
  emptyBodyValidators,
  validateRequest,
  acceptRequest,
)
router.patch(
  '/:id/start',
  requireApprovedVolunteer,
  requestIdValidators,
  emptyBodyValidators,
  validateRequest,
  startRequest,
)
router.patch(
  '/:id/complete',
  requireApprovedVolunteer,
  requestIdValidators,
  emptyBodyValidators,
  validateRequest,
  completeRequest,
)
router.patch(
  '/:id/release',
  requireApprovedVolunteer,
  releaseRequestValidators,
  validateRequest,
  releaseRequest,
)
router.get(
  '/:id',
  requestIdValidators,
  validateRequest,
  getRequestDetails,
)

export default router
