import mongoose from 'mongoose'
import { matchedData } from 'express-validator'
import User from '../models/User.js'
import Volunteer from '../models/Volunteer.js'
import { toSafeUser } from '../utils/safeUser.js'
import { toSafeVolunteer } from '../utils/safeVolunteer.js'
import { createNotification } from '../services/notificationService.js'

const userFields =
  '_id name email phone address city state pincode profileImage role accountStatus volunteerApprovalStatus createdAt updatedAt'

function createHttpError(statusCode, message) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

function paginationFrom(req) {
  const { page = 1, limit = 20 } = matchedData(req, { locations: ['query'] })
  return { page, limit, skip: (page - 1) * limit }
}

function paginationData(page, limit, total) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  }
}

function escapedRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export async function listUsers(req, res, next) {
  const filters = matchedData(req, { locations: ['query'] })
  const { page, limit, skip } = paginationFrom(req)
  const query = {}

  if (filters.accountStatus) {
    query.accountStatus = filters.accountStatus
  }
  if (filters.search) {
    const search = new RegExp(escapedRegex(filters.search), 'i')
    query.$or = [{ name: search }, { email: search }]
  }

  try {
    const [users, total] = await Promise.all([
      User.find(query)
        .select(userFields)
        .sort({ createdAt: -1, _id: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(query),
    ])

    return res.status(200).json({
      success: true,
      message: 'Users retrieved.',
      data: {
        users: users.map(toSafeUser),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

async function listVolunteers(req, res, next, forcedStatus) {
  const filters = matchedData(req, { locations: ['query'] })
  const { page, limit, skip } = paginationFrom(req)

  if (
    forcedStatus &&
    filters.approvalStatus &&
    filters.approvalStatus !== forcedStatus
  ) {
    return res.status(400).json({
      success: false,
      message: `This endpoint only lists ${forcedStatus} applications.`,
    })
  }

  const query = {
    approvalStatus: forcedStatus || filters.approvalStatus,
  }
  if (!query.approvalStatus) {
    delete query.approvalStatus
  }

  try {
    if (filters.search) {
      const search = new RegExp(escapedRegex(filters.search), 'i')
      const matchingUsers = await User.find({
        $or: [{ name: search }, { email: search }],
      })
        .select('_id')
        .lean()
      const userIds = matchingUsers.map(({ _id }) => _id)
      if (userIds.length === 0) {
        return res.status(200).json({
          success: true,
          message: 'Volunteer applications retrieved.',
          data: {
            volunteers: [],
            pagination: paginationData(page, limit, 0),
          },
        })
      }
      query.user = { $in: userIds }
    }

    const [volunteers, total] = await Promise.all([
      Volunteer.find(query)
        .populate({ path: 'user', select: userFields })
        .sort({ applicationSubmittedAt: -1, _id: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Volunteer.countDocuments(query),
    ])

    return res.status(200).json({
      success: true,
      message: 'Volunteer applications retrieved.',
      data: {
        volunteers: volunteers.map((volunteer) =>
          toSafeVolunteer(volunteer),
        ),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export function listAllVolunteers(req, res, next) {
  return listVolunteers(req, res, next)
}

export function listPendingVolunteers(req, res, next) {
  return listVolunteers(req, res, next, 'pending')
}

export async function getVolunteerApplication(req, res, next) {
  try {
    const volunteer = await Volunteer.findById(req.params.id)
      .populate({ path: 'user', select: userFields })
      .lean()

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Volunteer application was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Volunteer application retrieved.',
      data: { volunteer: toSafeVolunteer(volunteer) },
    })
  } catch (error) {
    return next(error)
  }
}

async function reviewVolunteer(req, res, next, approvalStatus, reason = '') {
  const session = await mongoose.startSession()
  let applicationId
  let volunteerUserId
  let transitioned = false
  let reviewedAt

  try {
    await session.withTransaction(async () => {
      const volunteer = await Volunteer.findById(req.params.id).session(session)
      if (!volunteer) {
        throw createHttpError(404, 'Volunteer application was not found.')
      }

      transitioned = volunteer.approvalStatus !== approvalStatus
      reviewedAt = new Date()
      volunteer.approvalStatus = approvalStatus
      volunteer.reviewedAt = reviewedAt
      volunteer.reviewedBy = req.user._id
      volunteer.rejectionReason = approvalStatus === 'rejected' ? reason : ''
      await volunteer.save({ session })

      const userUpdate = await User.updateOne(
        { _id: volunteer.user },
        { $set: { volunteerApprovalStatus: approvalStatus } },
        { session },
      )
      if (userUpdate.matchedCount !== 1) {
        throw createHttpError(404, 'Volunteer account was not found.')
      }
      applicationId = volunteer._id
      volunteerUserId = volunteer.user
    })

    if (transitioned) {
      await createNotification({
        recipient: volunteerUserId,
        type:
          approvalStatus === 'approved'
            ? 'volunteer_approved'
            : 'volunteer_rejected',
        title:
          approvalStatus === 'approved'
            ? 'Volunteer application approved'
            : 'Volunteer application not approved',
        message:
          approvalStatus === 'approved'
            ? 'Your volunteer application has been approved.'
            : 'Your volunteer application was not approved.',
        eventKey: `volunteer-status:${applicationId}:${reviewedAt.toISOString()}`,
      })
    }

    const updatedVolunteer = await Volunteer.findById(applicationId)
      .populate({ path: 'user', select: userFields })
      .lean()

    return res.status(200).json({
      success: true,
      message:
        approvalStatus === 'approved'
          ? 'Volunteer application approved.'
          : 'Volunteer application rejected.',
      data: { volunteer: toSafeVolunteer(updatedVolunteer) },
    })
  } catch (error) {
    return next(error)
  } finally {
    await session.endSession()
  }
}

export function approveVolunteer(req, res, next) {
  return reviewVolunteer(req, res, next, 'approved')
}

export function rejectVolunteer(req, res, next) {
  const { rejectionReason } = matchedData(req, { locations: ['body'] })
  return reviewVolunteer(req, res, next, 'rejected', rejectionReason)
}

export async function updateUserStatus(req, res, next) {
  const { accountStatus } = matchedData(req, { locations: ['body'] })

  if (
    accountStatus === 'suspended' &&
    req.params.id === req.user._id.toString()
  ) {
    return res.status(400).json({
      success: false,
      message: 'You cannot suspend your own admin account.',
    })
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: { accountStatus },
        ...(accountStatus === 'suspended'
          ? { $inc: { tokenVersion: 1 } }
          : {}),
      },
      { new: true, runValidators: true },
    ).select(userFields)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: `User account ${accountStatus === 'suspended' ? 'suspended' : 'reactivated'}.`,
      data: { user: toSafeUser(user) },
    })
  } catch (error) {
    return next(error)
  }
}
