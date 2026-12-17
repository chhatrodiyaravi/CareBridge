import mongoose from 'mongoose'
import { matchedData } from 'express-validator'
import User from '../models/User.js'
import Volunteer from '../models/Volunteer.js'
import Service from '../models/Service.js'
import ServiceRequest from '../models/ServiceRequest.js'
import { getRequestStatusCounts } from '../services/requestStats.js'
import { toSafeVolunteer } from '../utils/safeVolunteer.js'
import { notifyActiveAdmins } from '../services/notificationService.js'

function createHttpError(statusCode, message) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

function mergeSubdocument(currentValue, updates) {
  const current =
    currentValue && typeof currentValue.toObject === 'function'
      ? currentValue.toObject()
      : currentValue || {}

  return { ...current, ...updates }
}

export async function getVolunteerProfile(req, res, next) {
  try {
    const volunteer = await Volunteer.findOne({ user: req.user._id })
    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Volunteer application has not been submitted.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Volunteer profile retrieved.',
      data: { volunteer: toSafeVolunteer(volunteer, req.user) },
    })
  } catch (error) {
    return next(error)
  }
}

export async function updateVolunteerProfile(req, res, next) {
  const updates = matchedData(req, { locations: ['body'] })
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Provide at least one volunteer profile field to update.',
    })
  }

  try {
    const volunteer = await Volunteer.findOne({ user: req.user._id })
    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Submit a volunteer application before editing this profile.',
      })
    }

    if (updates.availability) {
      volunteer.availability = mergeSubdocument(
        volunteer.availability,
        updates.availability,
      )
    }
    if (updates.serviceLocation) {
      volunteer.serviceLocation = mergeSubdocument(
        volunteer.serviceLocation,
        updates.serviceLocation,
      )
    }
    for (const [field, value] of Object.entries(updates)) {
      if (field !== 'availability' && field !== 'serviceLocation') {
        volunteer[field] = value
      }
    }

    await volunteer.save()
    return res.status(200).json({
      success: true,
      message: 'Volunteer profile updated.',
      data: { volunteer: toSafeVolunteer(volunteer, req.user) },
    })
  } catch (error) {
    return next(error)
  }
}

export async function submitVolunteerApplication(req, res, next) {
  const data = matchedData(req, { locations: ['body'] })
  const session = await mongoose.startSession()
  let application
  let created = false
  let shouldNotifyAdmins = false

  try {
    await session.withTransaction(async () => {
      application = await Volunteer.findOne({ user: req.user._id }).session(
        session,
      )

      if (application?.approvalStatus === 'approved') {
        throw createHttpError(
          409,
          'Approved volunteers cannot submit a duplicate application.',
        )
      }

      shouldNotifyAdmins =
        !application ||
        application.approvalStatus !== 'pending' ||
        !application.applicationSubmittedAt

      if (!application) {
        application = new Volunteer({ user: req.user._id })
        created = true
      }

      application.bio = data.bio
      application.skills = data.skills
      application.serviceLocation = data.serviceLocation
      application.approvalStatus = 'pending'
      application.applicationSubmittedAt = new Date()
      application.reviewedAt = null
      application.reviewedBy = null
      application.rejectionReason = ''
      await application.save({ session })

      const userUpdate = await User.updateOne(
        { _id: req.user._id },
        { $set: { volunteerApprovalStatus: 'pending' } },
        { session },
      )
      if (userUpdate.matchedCount !== 1) {
        throw createHttpError(404, 'Volunteer account was not found.')
      }
    })

    req.user.volunteerApprovalStatus = 'pending'
    if (shouldNotifyAdmins) {
      await notifyActiveAdmins({
        type: 'volunteer_application_submitted',
        title: 'Volunteer application submitted',
        message: 'A new volunteer application is ready for review.',
        eventKey: `volunteer-application:${application._id}:${application.applicationSubmittedAt.toISOString()}`,
      })
    }
    return res.status(created ? 201 : 200).json({
      success: true,
      message: created
        ? 'Volunteer application submitted.'
        : 'Volunteer application resubmitted.',
      data: { volunteer: toSafeVolunteer(application, req.user) },
    })
  } catch (error) {
    return next(error)
  } finally {
    await session.endSession()
  }
}

export async function getVolunteerStatus(req, res, next) {
  try {
    const application = await Volunteer.findOne({ user: req.user._id }).select(
      'approvalStatus applicationSubmittedAt reviewedAt rejectionReason',
    )

    return res.status(200).json({
      success: true,
      message: application
        ? 'Volunteer application status retrieved.'
        : 'No volunteer application has been submitted.',
      data: {
        applicationStatus: application?.approvalStatus || 'not_submitted',
        applicationSubmittedAt:
          application?.applicationSubmittedAt || null,
        reviewedAt: application?.reviewedAt || null,
        rejectionReason:
          application?.approvalStatus === 'rejected'
            ? application.rejectionReason
            : '',
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function updateVolunteerAvailability(req, res, next) {
  const updates = matchedData(req, { locations: ['body'] })
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Provide days or timeSlots to update availability.',
    })
  }

  try {
    const volunteer = await Volunteer.findOne({ user: req.user._id })
    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Submit a volunteer application before updating availability.',
      })
    }

    volunteer.availability = mergeSubdocument(
      volunteer.availability,
      updates,
    )
    await volunteer.save()

    return res.status(200).json({
      success: true,
      message: 'Volunteer availability updated.',
      data: { volunteer: toSafeVolunteer(volunteer, req.user) },
    })
  } catch (error) {
    return next(error)
  }
}

export async function getVolunteerDashboard(req, res, next) {
  try {
    const volunteer = await Volunteer.findOne({ user: req.user._id })
    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Volunteer profile was not found.',
      })
    }

    const [activeServices, assignedCounts] = await Promise.all([
      Service.find({ status: 'active' }).select('_id').lean(),
      getRequestStatusCounts({ assignedVolunteer: req.user._id }),
    ])
    const availableRequests = await ServiceRequest.countDocuments({
      status: 'pending',
      user: { $ne: req.user._id },
      service: { $in: activeServices.map(({ _id }) => _id) },
    })

    return res.status(200).json({
      success: true,
      message: 'Volunteer dashboard retrieved.',
      data: {
        volunteer: toSafeVolunteer(volunteer, req.user),
        approvalStatus: volunteer.approvalStatus,
        availableRequests,
        acceptedRequests: assignedCounts.accepted,
        inProgressRequests: assignedCounts.in_progress,
        completedRequests: assignedCounts.completed,
        requestCountsAvailable: true,
      },
    })
  } catch (error) {
    return next(error)
  }
}
