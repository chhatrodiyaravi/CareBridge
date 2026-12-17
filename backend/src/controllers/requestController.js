import { matchedData } from 'express-validator'
import mongoose from 'mongoose'
import Service from '../models/Service.js'
import ServiceRequest from '../models/ServiceRequest.js'
import User from '../models/User.js'
import { getRequestStatusCounts } from '../services/requestStats.js'
import {
  createNotification,
  notifyActiveAdmins,
} from '../services/notificationService.js'

const userFields = '_id name email phone profileImage role accountStatus'
const serviceFields = '_id title slug category shortDescription description image status'

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function paginationFrom(req) {
  const { page = 1, limit = 20 } = matchedData(req, { locations: ['query'] })
  return { page, limit, skip: (page - 1) * limit }
}

function paginationData(page, limit, total) {
  return { page, limit, total, totalPages: Math.ceil(total / limit) }
}

function valueId(value) {
  if (!value) {
    return null
  }
  return value._id ? value._id.toString() : value.toString()
}

function personData(
  person,
  includeContact = false,
  includeAdministrativeFields = false,
) {
  if (!person || typeof person !== 'object' || !person._id) {
    return valueId(person)
  }

  return {
    id: person._id.toString(),
    name: person.name,
    profileImage: person.profileImage || { url: '', publicId: '' },
    ...(includeContact
      ? {
          email: person.email,
          phone: person.phone,
        }
      : {}),
    ...(includeAdministrativeFields
      ? {
          role: person.role,
          accountStatus: person.accountStatus,
        }
      : {}),
  }
}

function serviceData(service, admin = false) {
  if (!service || typeof service !== 'object' || !service._id) {
    return valueId(service)
  }

  return {
    id: service._id.toString(),
    title: service.title,
    slug: service.slug,
    category: service.category,
    shortDescription: service.shortDescription,
    ...(admin
      ? {
          description: service.description,
          image: service.image || null,
          status: service.status,
        }
      : {}),
  }
}

function serializeRequest(request, audience) {
  const admin = audience === 'admin'
  const privateDetails = audience !== 'available'
  return {
    id: request._id.toString(),
    ...(audience !== 'available'
      ? {
          user: personData(
            request.user,
            admin || audience === 'owner' || audience === 'assigned',
            admin,
          ),
        }
      : {}),
    service: serviceData(request.service, admin),
    description: request.description,
    location: privateDetails
      ? request.location
      : { city: request.location.city, state: request.location.state },
    requestedDate: request.requestedDate,
    timeSlot: request.timeSlot,
    status: request.status,
    assignedVolunteer:
      request.assignedVolunteer == null
        ? null
        : personData(
            request.assignedVolunteer,
            admin || audience === 'owner',
            admin,
          ),
    acceptedAt: request.acceptedAt,
    startedAt: request.startedAt,
    completedAt: request.completedAt,
    cancelledAt: request.cancelledAt,
    ...(admin
      ? {
          cancelledBy: valueId(request.cancelledBy),
          cancellationReason: request.cancellationReason,
          rejectionReason: request.rejectionReason,
          reviewedAt: request.reviewedAt,
          reviewedBy: valueId(request.reviewedBy),
          releaseHistory: (request.releaseHistory || []).map((release) => ({
            reason: release.reason,
            releasedAt: release.releasedAt,
            releasedBy: personData(release.releasedBy, true, true),
          })),
        }
      : {}),
    createdAt: request.createdAt,
    updatedAt: request.updatedAt,
  }
}

function populateRequest(query, includeAdminFields = false) {
  return query
    .populate({ path: 'user', select: userFields })
    .populate({
      path: 'service',
      select: includeAdminFields ? serviceFields : '_id title slug category shortDescription',
    })
    .populate({ path: 'assignedVolunteer', select: userFields })
}

function requestNotFound(res) {
  return res.status(404).json({
    success: false,
    message: 'Service request was not found.',
  })
}

function invalidTransition(
  res,
  message = 'Request status does not allow this action.',
) {
  return res.status(409).json({ success: false, message })
}

export async function createRequest(req, res, next) {
  const data = matchedData(req, { locations: ['body'] })

  try {
    const service = await Service.exists({
      _id: data.service,
      status: 'active',
    })
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'An active service with this ID was not found.',
      })
    }

    const [year, month, day] = data.requestedDate.split('-').map(Number)
    const request = await ServiceRequest.create({
      user: req.user._id,
      service: data.service,
      description: data.description,
      location: data.location,
      requestedDate: new Date(Date.UTC(year, month - 1, day)),
      timeSlot: data.timeSlot,
      status: 'pending',
      assignedVolunteer: null,
    })
    await notifyActiveAdmins({
      type: 'request_created',
      title: 'New service request',
      message: 'A new service request is waiting for review.',
      relatedRequest: request._id,
      eventKey: `request-created:${request._id}`,
    })
    const populated = await populateRequest(
      ServiceRequest.findById(request._id),
    ).lean()

    return res.status(201).json({
      success: true,
      message: 'Service request created.',
      data: { request: serializeRequest(populated, 'owner') },
    })
  } catch (error) {
    return next(error)
  }
}

export async function listMyRequests(req, res, next) {
  const { page, limit, skip } = paginationFrom(req)
  const { status } = matchedData(req, { locations: ['query'] })
  const filter = { user: req.user._id, ...(status ? { status } : {}) }

  try {
    const [requests, total] = await Promise.all([
      populateRequest(ServiceRequest.find(filter))
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ServiceRequest.countDocuments(filter),
    ])

    return res.status(200).json({
      success: true,
      message: 'Your service requests were retrieved.',
      data: {
        requests: requests.map((request) =>
          serializeRequest(request, 'owner'),
        ),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function getRequestDetails(req, res, next) {
  try {
    const request = await populateRequest(
      ServiceRequest.findById(req.params.id),
    ).lean()
    if (!request) {
      return requestNotFound(res)
    }

    const isOwner = valueId(request.user) === req.user._id.toString()
    const isAssigned =
      valueId(request.assignedVolunteer) === req.user._id.toString()
    const isAdmin = req.user.role === 'admin'
    if (!isOwner && !isAssigned && !isAdmin) {
      return requestNotFound(res)
    }

    return res.status(200).json({
      success: true,
      message: 'Service request retrieved.',
      data: {
        request: serializeRequest(
          request,
          isAdmin ? 'admin' : isAssigned ? 'assigned' : 'owner',
        ),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function cancelRequest(req, res, next) {
  const { cancellationReason } = matchedData(req, { locations: ['body'] })
  const isAdmin = req.user.role === 'admin'
  const filter = {
    _id: req.params.id,
    status: { $in: ['pending', 'accepted'] },
    ...(!isAdmin ? { user: req.user._id } : {}),
  }
  const now = new Date()

  try {
    if (
      !isAdmin &&
      !(await ServiceRequest.exists({
        _id: req.params.id,
        user: req.user._id,
      }))
    ) {
      return requestNotFound(res)
    }

    const request = await ServiceRequest.findOneAndUpdate(
      filter,
      {
        $set: {
          status: 'cancelled',
          cancelledAt: now,
          cancelledBy: req.user._id,
          cancellationReason,
          assignedVolunteer: null,
        },
      },
      { new: false, runValidators: true },
    )
    if (!request) {
      return invalidTransition(res)
    }

    await createNotification({
      recipient: request.user,
      type: 'request_cancelled',
      title: 'Service request cancelled',
      message: 'Your service request has been cancelled.',
      relatedRequest: request._id,
      eventKey: `request-cancelled:${request._id}`,
    })
    if (request.assignedVolunteer) {
      await createNotification({
        recipient: request.assignedVolunteer,
        type: 'request_cancelled',
        title: 'Assigned request cancelled',
        message: 'A service request assigned to you has been cancelled.',
        relatedRequest: request._id,
        eventKey: `request-cancelled:${request._id}`,
      })
    }

    const populated = await populateRequest(
      ServiceRequest.findById(request._id),
      isAdmin,
    ).lean()
    return res.status(200).json({
      success: true,
      message: 'Service request cancelled.',
      data: {
        request: serializeRequest(populated, isAdmin ? 'admin' : 'owner'),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function listAvailableRequests(req, res, next) {
  const { page, limit, skip } = paginationFrom(req)
  const filters = matchedData(req, { locations: ['query'] })

  try {
    const activeServices = await Service.find({
      status: 'active',
      ...(filters.category ? { category: filters.category } : {}),
    })
      .select('_id')
      .lean()
    const filter = {
      status: 'pending',
      user: { $ne: req.user._id },
      service: { $in: activeServices.map(({ _id }) => _id) },
      ...(filters.city
        ? {
            'location.city': new RegExp(
              `^${escapeRegex(filters.city)}$`,
              'i',
            ),
          }
        : {}),
    }
    const [requests, total] = await Promise.all([
      populateRequest(ServiceRequest.find(filter))
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ServiceRequest.countDocuments(filter),
    ])

    return res.status(200).json({
      success: true,
      message: 'Available service requests retrieved.',
      data: {
        requests: requests.map((request) =>
          serializeRequest(request, 'available'),
        ),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function acceptRequest(req, res, next) {
  const now = new Date()

  try {
    const request = await ServiceRequest.findOneAndUpdate(
      {
        _id: req.params.id,
        status: 'pending',
        user: { $ne: req.user._id },
      },
      {
        $set: {
          status: 'accepted',
          assignedVolunteer: req.user._id,
          acceptedAt: now,
        },
      },
      { new: true, runValidators: true },
    )

    if (!request) {
      const current = await ServiceRequest.findById(req.params.id)
        .select('user status')
        .lean()
      if (!current) {
        return requestNotFound(res)
      }
      if (valueId(current.user) === req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'You cannot accept your own request.',
        })
      }
      return invalidTransition(
        res,
        'This request has already been accepted or is no longer available.',
      )
    }

    await createNotification({
      recipient: request.user,
      type: 'request_accepted',
      title: 'Your request was accepted',
      message: 'A volunteer has accepted your service request.',
      relatedRequest: request._id,
      eventKey: `request-accepted:${request._id}:${now.toISOString()}`,
    })

    const populated = await populateRequest(
      ServiceRequest.findById(request._id),
    ).lean()
    return res.status(200).json({
      success: true,
      message: 'Service request accepted.',
      data: { request: serializeRequest(populated, 'assigned') },
    })
  } catch (error) {
    return next(error)
  }
}

export async function listAssignedRequests(req, res, next) {
  const { page, limit, skip } = paginationFrom(req)
  const { status } = matchedData(req, { locations: ['query'] })
  const filter = {
    assignedVolunteer: req.user._id,
    ...(status ? { status } : {}),
  }

  try {
    const [requests, total] = await Promise.all([
      populateRequest(ServiceRequest.find(filter))
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ServiceRequest.countDocuments(filter),
    ])

    return res.status(200).json({
      success: true,
      message: 'Assigned service requests retrieved.',
      data: {
        requests: requests.map((request) =>
          serializeRequest(request, 'assigned'),
        ),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

async function updateAssignedStatus(
  req,
  res,
  next,
  fromStatus,
  toStatus,
  dateField,
) {
  try {
    const request = await ServiceRequest.findOneAndUpdate(
      {
        _id: req.params.id,
        assignedVolunteer: req.user._id,
        status: fromStatus,
      },
      { $set: { status: toStatus, [dateField]: new Date() } },
      { new: true, runValidators: true },
    )
    if (!request) {
      const exists = await ServiceRequest.exists({
        _id: req.params.id,
        assignedVolunteer: req.user._id,
      })
      return exists ? invalidTransition(res) : requestNotFound(res)
    }

    const notificationType =
      toStatus === 'in_progress' ? 'request_started' : 'request_completed'
    const notificationTitle =
      toStatus === 'in_progress'
        ? 'Assistance has started'
        : 'Your request was completed'
    const notificationMessage =
      toStatus === 'in_progress'
        ? 'The volunteer has started helping with your service request.'
        : 'The volunteer marked your service request as completed.'
    await createNotification({
      recipient: request.user,
      type: notificationType,
      title: notificationTitle,
      message: notificationMessage,
      relatedRequest: request._id,
      eventKey: `${notificationType}:${request._id}`,
    })

    const populated = await populateRequest(
      ServiceRequest.findById(request._id),
    ).lean()
    return res.status(200).json({
      success: true,
      message:
        toStatus === 'in_progress'
          ? 'Assistance started.'
          : 'Assistance completed.',
      data: { request: serializeRequest(populated, 'assigned') },
    })
  } catch (error) {
    return next(error)
  }
}

export function startRequest(req, res, next) {
  return updateAssignedStatus(
    req,
    res,
    next,
    'accepted',
    'in_progress',
    'startedAt',
  )
}

export function completeRequest(req, res, next) {
  return updateAssignedStatus(
    req,
    res,
    next,
    'in_progress',
    'completed',
    'completedAt',
  )
}

export async function releaseRequest(req, res, next) {
  const { releaseReason } = matchedData(req, { locations: ['body'] })
  const now = new Date()

  try {
    const request = await ServiceRequest.findOneAndUpdate(
      {
        _id: req.params.id,
        assignedVolunteer: req.user._id,
        status: 'accepted',
      },
      {
        $set: {
          status: 'pending',
          assignedVolunteer: null,
          acceptedAt: null,
        },
        $push: {
          releaseHistory: {
            reason: releaseReason,
            releasedAt: now,
            releasedBy: req.user._id,
          },
        },
      },
      { new: true, runValidators: true },
    )
    if (!request) {
      const exists = await ServiceRequest.exists({
        _id: req.params.id,
        assignedVolunteer: req.user._id,
      })
      return exists ? invalidTransition(res) : requestNotFound(res)
    }

    await createNotification({
      recipient: request.user,
      type: 'request_released',
      title: 'Request available again',
      message: 'A volunteer released your request, which is available again.',
      relatedRequest: request._id,
      eventKey: `request-released:${request._id}:${now.toISOString()}`,
    })

    const populated = await populateRequest(
      ServiceRequest.findById(request._id),
    ).lean()
    return res.status(200).json({
      success: true,
      message: 'Service request released and made available again.',
      data: { request: serializeRequest(populated, 'owner') },
    })
  } catch (error) {
    return next(error)
  }
}

export async function listAdminRequests(req, res, next) {
  const { page, limit, skip } = paginationFrom(req)
  const filters = matchedData(req, { locations: ['query'] })
  const filter = {}

  if (filters.status) filter.status = filters.status
  if (filters.service) filter.service = filters.service
  if (filters.city) {
    filter['location.city'] = new RegExp(
      `^${escapeRegex(filters.city)}$`,
      'i',
    )
  }

  try {
    if (filters.search) {
      const search = new RegExp(escapeRegex(filters.search), 'i')
      const users = await User.find({
        $or: [{ name: search }, { email: search }],
      })
        .select('_id')
        .lean()
      filter.$or = [
        ...(mongoose.isValidObjectId(filters.search)
          ? [{ _id: filters.search }]
          : []),
        ...(users.length
          ? [{ user: { $in: users.map(({ _id }) => _id) } }]
          : []),
      ]
      if (filter.$or.length === 0) {
        return res.status(200).json({
          success: true,
          message: 'Service requests retrieved.',
          data: {
            requests: [],
            pagination: paginationData(page, limit, 0),
          },
        })
      }
    }

    const [requests, total] = await Promise.all([
      populateRequest(ServiceRequest.find(filter), true)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ServiceRequest.countDocuments(filter),
    ])

    return res.status(200).json({
      success: true,
      message: 'Service requests retrieved.',
      data: {
        requests: requests.map((request) =>
          serializeRequest(request, 'admin'),
        ),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function getAdminRequestDetails(req, res, next) {
  try {
    const request = await populateRequest(
      ServiceRequest.findById(req.params.id),
      true,
    ).populate({
      path: 'releaseHistory.releasedBy',
      select: '_id name email role',
    }).lean()
    if (!request) {
      return requestNotFound(res)
    }

    return res.status(200).json({
      success: true,
      message: 'Administrative service request details retrieved.',
      data: { request: serializeRequest(request, 'admin') },
    })
  } catch (error) {
    return next(error)
  }
}

export async function adminCancelRequest(req, res, next) {
  const { cancellationReason } = matchedData(req, { locations: ['body'] })
  const now = new Date()

  try {
    const request = await ServiceRequest.findOneAndUpdate(
      {
        _id: req.params.id,
        status: { $in: ['pending', 'accepted'] },
      },
      {
        $set: {
          status: 'cancelled',
          cancelledAt: now,
          cancelledBy: req.user._id,
          cancellationReason,
          assignedVolunteer: null,
        },
      },
      { new: false, runValidators: true },
    )
    if (!request) {
      const exists = await ServiceRequest.exists({ _id: req.params.id })
      return exists ? invalidTransition(res) : requestNotFound(res)
    }

    await createNotification({
      recipient: request.user,
      type: 'request_cancelled',
      title: 'Service request cancelled',
      message: 'An administrator cancelled your service request.',
      relatedRequest: request._id,
      eventKey: `admin-request-cancelled:${request._id}`,
    })
    if (request.assignedVolunteer) {
      await createNotification({
        recipient: request.assignedVolunteer,
        type: 'request_cancelled',
        title: 'Assigned request cancelled',
        message: 'An administrator cancelled a request assigned to you.',
        relatedRequest: request._id,
        eventKey: `admin-request-cancelled:${request._id}`,
      })
    }

    const populated = await populateRequest(
      ServiceRequest.findById(request._id),
      true,
    ).lean()
    return res.status(200).json({
      success: true,
      message: 'Service request cancelled by an administrator.',
      data: { request: serializeRequest(populated, 'admin') },
    })
  } catch (error) {
    return next(error)
  }
}

export async function adminRejectRequest(req, res, next) {
  const { rejectionReason } = matchedData(req, { locations: ['body'] })
  const now = new Date()

  try {
    const request = await ServiceRequest.findOneAndUpdate(
      { _id: req.params.id, status: 'pending' },
      {
        $set: {
          status: 'rejected',
          rejectionReason,
          reviewedAt: now,
          reviewedBy: req.user._id,
        },
      },
      { new: true, runValidators: true },
    )
    if (!request) {
      const exists = await ServiceRequest.exists({ _id: req.params.id })
      return exists ? invalidTransition(res) : requestNotFound(res)
    }

    await createNotification({
      recipient: request.user,
      type: 'request_rejected',
      title: 'Service request not accepted',
      message: 'An administrator rejected your service request.',
      relatedRequest: request._id,
      eventKey: `request-rejected:${request._id}`,
    })

    const populated = await populateRequest(
      ServiceRequest.findById(request._id),
      true,
    ).lean()
    return res.status(200).json({
      success: true,
      message: 'Service request rejected.',
      data: { request: serializeRequest(populated, 'admin') },
    })
  } catch (error) {
    return next(error)
  }
}

export async function getAdminRequestDashboard(_req, res, next) {
  try {
    const stats = await getRequestStatusCounts()
    return res.status(200).json({
      success: true,
      message: 'Administrative request statistics retrieved.',
      data: {
        requests: {
          total: stats.total,
          pending: stats.pending,
          accepted: stats.accepted,
          inProgress: stats.in_progress,
          completed: stats.completed,
          cancelled: stats.cancelled,
          rejected: stats.rejected,
        },
      },
    })
  } catch (error) {
    return next(error)
  }
}
