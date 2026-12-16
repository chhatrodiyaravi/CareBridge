import mongoose from 'mongoose'

const allowedDays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]
const allowedTimeSlots = ['Morning', 'Afternoon', 'Evening']

const availabilitySchema = new mongoose.Schema(
  {
    days: {
      type: [{ type: String, enum: allowedDays }],
      default: [],
    },
    timeSlots: {
      type: [{ type: String, enum: allowedTimeSlots }],
      default: [],
    },
  },
  { _id: false },
)

const serviceLocationSchema = new mongoose.Schema(
  {
    city: { type: String, trim: true, maxlength: 100, default: '' },
    state: { type: String, trim: true, maxlength: 100, default: '' },
    pincode: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: (value) => !value || /^\d{6}$/.test(value),
        message: 'Pincode must contain exactly 6 digits.',
      },
    },
  },
  { _id: false },
)

const volunteerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },
    skills: {
      type: [{ type: String, trim: true, maxlength: 50 }],
      default: [],
      validate: {
        validator(skills) {
          if (!Array.isArray(skills)) {
            return false
          }
          return (
            skills.length <= 20 &&
            new Set(skills.map((skill) => skill.toLowerCase())).size ===
              skills.length
          )
        },
        message: 'Skills must be unique and contain no more than 20 items.',
      },
    },
    availability: {
      type: availabilitySchema,
      default: () => ({}),
    },
    serviceLocation: {
      type: serviceLocationSchema,
      default: () => ({}),
    },
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    applicationSubmittedAt: {
      type: Date,
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    rejectionReason: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
  },
  { timestamps: true },
)

volunteerSchema.index({ approvalStatus: 1, applicationSubmittedAt: -1 })

const Volunteer = mongoose.model('Volunteer', volunteerSchema)

export default Volunteer
