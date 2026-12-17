import { matchedData } from 'express-validator'
import Notification from '../models/Notification.js'

function paginationData(page, limit, total) {
  return { page, limit, total, totalPages: Math.ceil(total / limit) }
}

export async function listNotifications(req, res, next) {
  const { page = 1, limit = 20, unread } = matchedData(req, {
    locations: ['query'],
  })
  const filter = {
    recipient: req.user._id,
    ...(unread ? { isRead: false } : {}),
  }
  const skip = (page - 1) * limit

  try {
    const [notifications, total] = await Promise.all([
      Notification.find(filter)
        .select('_id type title message relatedRequest isRead readAt createdAt')
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Notification.countDocuments(filter),
    ])

    return res.status(200).json({
      success: true,
      message: 'Notifications retrieved.',
      data: {
        notifications: notifications.map((notification) => ({
          id: notification._id.toString(),
          type: notification.type,
          title: notification.title,
          message: notification.message,
          relatedRequest: notification.relatedRequest?.toString() || null,
          isRead: notification.isRead,
          readAt: notification.readAt,
          createdAt: notification.createdAt,
        })),
        pagination: paginationData(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function getUnreadNotificationCount(req, res, next) {
  try {
    const count = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false,
    })

    return res.status(200).json({
      success: true,
      message: 'Unread notification count retrieved.',
      data: { count },
    })
  } catch (error) {
    return next(error)
  }
}

export async function markNotificationRead(req, res, next) {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipient: req.user._id, isRead: false },
      { $set: { isRead: true, readAt: new Date() } },
      { new: true, runValidators: true },
    )

    if (!notification) {
      const ownedNotification = await Notification.exists({
        _id: req.params.id,
        recipient: req.user._id,
      })
      if (!ownedNotification) {
        return res.status(404).json({
          success: false,
          message: 'Notification was not found.',
        })
      }

      return res.status(200).json({
        success: true,
        message: 'Notification was already read.',
        data: {},
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Notification marked as read.',
      data: {},
    })
  } catch (error) {
    return next(error)
  }
}

export async function markAllNotificationsRead(req, res, next) {
  try {
    const result = await Notification.updateMany(
      { recipient: req.user._id, isRead: false },
      { $set: { isRead: true, readAt: new Date() } },
    )

    return res.status(200).json({
      success: true,
      message: 'All notifications marked as read.',
      data: { modifiedCount: result.modifiedCount },
    })
  } catch (error) {
    return next(error)
  }
}

export async function deleteNotification(req, res, next) {
  try {
    const result = await Notification.deleteOne({
      _id: req.params.id,
      recipient: req.user._id,
    })

    if (result.deletedCount !== 1) {
      return res.status(404).json({
        success: false,
        message: 'Notification was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Notification deleted.',
      data: {},
    })
  } catch (error) {
    return next(error)
  }
}
