import Notification from '../models/Notification.js'
import User from '../models/User.js'

export async function createNotification({
  recipient,
  type,
  title,
  message,
  relatedRequest = null,
  eventKey,
}) {
  try {
    const dedupeKey = `${eventKey}:${recipient.toString()}`
    await Notification.updateOne(
      { dedupeKey },
      {
        $setOnInsert: {
          recipient,
          type,
          title,
          message,
          relatedRequest,
          isRead: false,
          readAt: null,
          dedupeKey,
        },
      },
      { upsert: true, setDefaultsOnInsert: true },
    )
  } catch (error) {
    if (error.code !== 11000) {
      console.error('Unable to create CareBridge notification:', error)
    }
  }
}

export async function notifyActiveAdmins(notification) {
  try {
    const admins = await User.find({
      role: 'admin',
      accountStatus: 'active',
    })
      .select('_id')
      .lean()

    await Promise.all(
      admins.map(({ _id }) =>
        createNotification({ ...notification, recipient: _id }),
      ),
    )
  } catch (error) {
    console.error('Unable to notify CareBridge administrators:', error)
  }
}
