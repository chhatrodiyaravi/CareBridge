import { matchedData } from 'express-validator'
import mongoose from 'mongoose'
import Review from '../models/Review.js'
import ServiceRequest from '../models/ServiceRequest.js'
import User from '../models/User.js'
import { createNotification } from '../services/notificationService.js'

function paginationData(page, limit, total) {
  return { page, limit, total, totalPages: Math.ceil(total / limit) }
}

function serializeReview(review, includeModeration = false) {
  const serialized = {
    id: review._id.toString(),
    requestId: review.request?._id
      ? review.request._id.toString()
      : review.request?.toString(),
    rating: review.rating,
    comment: review.comment,
    isVisible: review.isVisible,
    createdAt: review.createdAt,
    updatedAt: review.updatedAt,
    ...(review.reviewer?.name
      ? { reviewerName: review.reviewer.name }
      : {}),
    ...(review.volunteer?.name
      ? {
          volunteer: {
            id: review.volunteer._id.toString(),
            name: review.volunteer.name,
          },
        }
      : {}),
    ...(includeModeration
      ? { moderationNote: review.moderationNote || '' }
      : {}),
  }

  return serialized
}

export async function createReview(req, res, next) {
  const { requestId, rating, comment = '' } = matchedData(req, {
    locations: ['body'],
  })

  try {
    const request = await ServiceRequest.findById(requestId).select(
      'user status assignedVolunteer',
    )

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Service request was not found.',
      })
    }
    if (!request.user.equals(req.user._id)) {
      return res.status(404).json({
        success: false,
        message: 'Service request was not found.',
      })
    }
    if (request.status !== 'completed') {
      return res.status(409).json({
        success: false,
        message: 'Only completed service requests can be reviewed.',
      })
    }
    if (!request.assignedVolunteer) {
      return res.status(409).json({
        success: false,
        message: 'This request has no assigned volunteer to review.',
      })
    }
    if (request.assignedVolunteer.equals(req.user._id)) {
      return res.status(400).json({
        success: false,
        message: 'You cannot review yourself.',
      })
    }

    const review = await Review.create({
      request: request._id,
      reviewer: req.user._id,
      volunteer: request.assignedVolunteer,
      rating,
      comment,
    })

    await createNotification({
      recipient: request.assignedVolunteer,
      type: 'review_received',
      title: 'You received a new review',
      message: `A CareBridge user left you a ${rating}-star review.`,
      relatedRequest: request._id,
      eventKey: `review:${review._id}`,
    })

    return res.status(201).json({
      success: true,
      message: 'Review submitted.',
      data: { review: serializeReview(review) },
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'This service request has already been reviewed.',
      })
    }
    return next(error)
  }
}

export async function listVolunteerReviews(req, res, next) {
  const { page = 1, limit = 20 } = matchedData(req, {
    locations: ['query'],
  })
  const volunteerId = req.params.volunteerId
  const skip = (page - 1) * limit
  const filter = { volunteer: volunteerId, isVisible: true }

  try {
    const volunteer = await User.exists({
      _id: volunteerId,
      role: 'volunteer',
      accountStatus: 'active',
    })
    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Volunteer was not found.',
      })
    }

    const [reviews, total, ratingResults] = await Promise.all([
      Review.find(filter)
        .select('_id request rating comment isVisible createdAt updatedAt')
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Review.countDocuments(filter),
      Review.aggregate([
        { $match: { volunteer: new mongoose.Types.ObjectId(volunteerId), isVisible: true } },
        {
          $facet: {
            summary: [
              {
                $group: {
                  _id: null,
                  averageRating: { $avg: '$rating' },
                  totalReviews: { $sum: 1 },
                },
              },
            ],
            distribution: [
              { $group: { _id: '$rating', count: { $sum: 1 } } },
            ],
          },
        },
      ]),
    ])

    const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    for (const item of ratingResults[0]?.distribution || []) {
      ratingDistribution[item._id] = item.count
    }
    const summary = ratingResults[0]?.summary?.[0]

    return res.status(200).json({
      success: true,
      message: 'Volunteer reviews retrieved.',
      data: {
        reviews: reviews.map((review) => ({
          ...serializeReview(review),
          reviewerName: 'CareBridge member',
        })),
        rating: {
          averageRating: summary?.averageRating || 0,
          totalReviews: summary?.totalReviews || 0,
          ratingDistribution,
        },
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function listMyReviews(req, res, next) {
  const { page = 1, limit = 20, requestId } = matchedData(req, {
    locations: ['query'],
  })
  const filter = {
    reviewer: req.user._id,
    ...(requestId ? { request: requestId } : {}),
  }
  const skip = (page - 1) * limit

  try {
    const [reviews, total] = await Promise.all([
      Review.find(filter)
        .select('_id request volunteer rating comment isVisible createdAt updatedAt')
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Review.countDocuments(filter),
    ])

    return res.status(200).json({
      success: true,
      message: 'Your reviews retrieved.',
      data: {
        reviews: reviews.map((review) => ({
          ...serializeReview(review),
          requestId: review.request.toString(),
          volunteer: review.volunteer.toString(),
        })),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function updateReview(req, res, next) {
  const { rating, comment = '' } = matchedData(req, {
    locations: ['body'],
  })

  try {
    const review = await Review.findOneAndUpdate(
      { _id: req.params.id, reviewer: req.user._id },
      { $set: { rating, comment } },
      { new: true, runValidators: true },
    )

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Review updated.',
      data: { review: serializeReview(review) },
    })
  } catch (error) {
    return next(error)
  }
}

export async function listAdminReviews(req, res, next) {
  const { page = 1, limit = 20, visibility } = matchedData(req, {
    locations: ['query'],
  })
  const filter =
    visibility === 'visible'
      ? { isVisible: true }
      : visibility === 'hidden'
        ? { isVisible: false }
        : {}
  const skip = (page - 1) * limit

  try {
    const [reviews, total] = await Promise.all([
      Review.find(filter)
        .populate({ path: 'reviewer', select: '_id name' })
        .populate({ path: 'volunteer', select: '_id name' })
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Review.countDocuments(filter),
    ])

    return res.status(200).json({
      success: true,
      message: 'Reviews retrieved.',
      data: {
        reviews: reviews.map((review) => serializeReview(review, true)),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function moderateReview(req, res, next) {
  const { isVisible, moderationNote = '' } = matchedData(req, {
    locations: ['body'],
  })

  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          isVisible,
          moderationNote: isVisible ? '' : moderationNote,
        },
      },
      { new: true, runValidators: true },
    )
      .populate({ path: 'reviewer', select: '_id name' })
      .populate({ path: 'volunteer', select: '_id name' })
      .lean()

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: isVisible ? 'Review restored.' : 'Review hidden.',
      data: { review: serializeReview(review, true) },
    })
  } catch (error) {
    return next(error)
  }
}
