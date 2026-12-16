import { Router } from 'express'
import {
  deleteProfileImage,
  deleteServiceImage,
  uploadProfileImage,
  uploadServiceImage,
} from '../controllers/uploadController.js'
import { authenticate } from '../middleware/authMiddleware.js'
import { parseImageUpload } from '../middleware/uploadMiddleware.js'
import { authorizeRoles } from '../middleware/roleMiddleware.js'

const router = Router()

router.post(
  '/profile-image',
  authenticate,
  authorizeRoles('user', 'volunteer'),
  parseImageUpload,
  uploadProfileImage,
)
router.delete(
  '/profile-image',
  authenticate,
  authorizeRoles('user', 'volunteer'),
  deleteProfileImage,
)
router.post(
  '/service-image',
  authenticate,
  authorizeRoles('admin'),
  parseImageUpload,
  uploadServiceImage,
)
router.delete(
  '/service-image/:publicId',
  authenticate,
  authorizeRoles('admin'),
  deleteServiceImage,
)

export default router
