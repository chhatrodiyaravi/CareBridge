import { Router } from 'express'
import {
  createReview,
  listMyReviews,
  listVolunteerReviews,
  updateReview,
} from '../controllers/reviewController.js'
import { authenticate } from '../middleware/authMiddleware.js'
import { authorizeRoles } from '../middleware/roleMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  myReviewListValidators,
  reviewCreateValidators,
  reviewUpdateValidators,
  volunteerReviewListValidators,
} from '../validators/reviewValidators.js'

const router = Router()

router.use(authenticate)
router.get(
  '/volunteer/:volunteerId',
  volunteerReviewListValidators,
  validateRequest,
  listVolunteerReviews,
)
router.get(
  '/my',
  authorizeRoles('user'),
  myReviewListValidators,
  validateRequest,
  listMyReviews,
)
router.post(
  '/',
  authorizeRoles('user'),
  reviewCreateValidators,
  validateRequest,
  createReview,
)
router.put(
  '/:id',
  authorizeRoles('user'),
  reviewUpdateValidators,
  validateRequest,
  updateReview,
)

export default router
