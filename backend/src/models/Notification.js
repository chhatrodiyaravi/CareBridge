import mongoose from 'mongoose'

const notificationTypes = [
  'request_created',
  'request_accepted',
  'request_started',
  'request_completed',
  'request_cancelled',
  'request_rejected',
  'request_released',
  'volunteer_application_submitted',
  'volunteer_approved',
  'volunteer_rejected',
  'review_received',
]

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: { type: String, enum: notificationTypes, required: true },
    title: { type: String, required: true, trim: true, maxlength: 150 },
    message: { type: String, required: true, trim: true, maxlength: 500 },
    relatedRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceRequest',
      default: null,
    },
    isRead: { type: Boolean, default: false },
    readAt: { type: Date, default: null },
    dedupeKey: { type: String, required: true, maxlength: 300 },
  },
  { timestamps: true },
)

notificationSchema.index({ recipient: 1, isRead: 1, createdAt: -1 })
notificationSchema.index({ recipient: 1, createdAt: -1 })
notificationSchema.index({ relatedRequest: 1 })
notificationSchema.index({ dedupeKey: 1 }, { unique: true })

const Notification = mongoose.model('Notification', notificationSchema)

export default Notification
