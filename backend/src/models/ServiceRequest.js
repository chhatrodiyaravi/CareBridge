import mongoose from 'mongoose'

const requestStatuses = [
  'pending',
  'accepted',
  'in_progress',
  'completed',
  'cancelled',
  'rejected',
]
const timeSlots = ['Morning', 'Afternoon', 'Evening']

const locationSchema = new mongoose.Schema(
  {
    address: { type: String, required: true, trim: true, maxlength: 300 },
    city: { type: String, required: true, trim: true, maxlength: 100 },
    state: { type: String, required: true, trim: true, maxlength: 100 },
    pincode: {
      type: String,
      required: true,
      trim: true,
      match: /^\d{6}$/,
    },
  },
  { _id: false },
)

const releaseHistorySchema = new mongoose.Schema(
  {
    reason: { type: String, required: true, trim: true, maxlength: 1000 },
    releasedAt: { type: Date, required: true },
    releasedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { _id: false },
)

const serviceRequestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1000,
    },
    location: { type: locationSchema, required: true },
    requestedDate: { type: Date, required: true },
    timeSlot: { type: String, enum: timeSlots, required: true },
    status: {
      type: String,
      enum: requestStatuses,
      default: 'pending',
      required: true,
    },
    assignedVolunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    acceptedAt: { type: Date, default: null },
    startedAt: { type: Date, default: null },
    completedAt: { type: Date, default: null },
    cancelledAt: { type: Date, default: null },
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    cancellationReason: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    rejectionReason: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    reviewedAt: { type: Date, default: null },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    releaseHistory: { type: [releaseHistorySchema], default: [] },
  },
  { timestamps: true },
)

serviceRequestSchema.index({ user: 1 })
serviceRequestSchema.index({ service: 1 })
serviceRequestSchema.index({ assignedVolunteer: 1 })
serviceRequestSchema.index({ status: 1 })
serviceRequestSchema.index({ requestedDate: 1 })
serviceRequestSchema.index({ createdAt: -1 })

const ServiceRequest = mongoose.model('ServiceRequest', serviceRequestSchema)

export default ServiceRequest
