import { Router } from 'express'
import {
  createService,
  deleteService,
  getPublicServiceById,
  getPublicServiceBySlug,
  listPublicServices,
  updateService,
  updateServiceStatus,
} from '../controllers/serviceController.js'
import { authenticate } from '../middleware/authMiddleware.js'
import { authorizeRoles } from '../middleware/roleMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  createServiceValidators,
  publicServiceListValidators,
  serviceIdValidators,
  serviceSlugValidators,
  updateServiceStatusValidators,
  updateServiceValidators,
} from '../validators/serviceValidators.js'

const router = Router()

router.get('/', publicServiceListValidators, validateRequest, listPublicServices)
router.get(
  '/slug/:slug',
  serviceSlugValidators,
  validateRequest,
  getPublicServiceBySlug,
)
router.get(
  '/:id',
  serviceIdValidators,
  validateRequest,
  getPublicServiceById,
)
router.post(
  '/',
  authenticate,
  authorizeRoles('admin'),
  createServiceValidators,
  validateRequest,
  createService,
)
router.put(
  '/:id',
  authenticate,
  authorizeRoles('admin'),
  updateServiceValidators,
  validateRequest,
  updateService,
)
router.patch(
  '/:id/status',
  authenticate,
  authorizeRoles('admin'),
  updateServiceStatusValidators,
  validateRequest,
  updateServiceStatus,
)
router.delete(
  '/:id',
  authenticate,
  authorizeRoles('admin'),
  serviceIdValidators,
  validateRequest,
  deleteService,
)

export default router
