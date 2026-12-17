import { Router } from 'express'
import {
  deleteNotification,
  getUnreadNotificationCount,
  listNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../controllers/notificationController.js'
import { authenticate } from '../middleware/authMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  notificationIdValidators,
  notificationListValidators,
} from '../validators/notificationValidators.js'

const router = Router()

router.use(authenticate)
router.get(
  '/',
  notificationListValidators,
  validateRequest,
  listNotifications,
)
router.get('/unread-count', getUnreadNotificationCount)
router.patch('/read-all', markAllNotificationsRead)
router.patch(
  '/:id/read',
  notificationIdValidators,
  validateRequest,
  markNotificationRead,
)
router.delete(
  '/:id',
  notificationIdValidators,
  validateRequest,
  deleteNotification,
)

export default router
