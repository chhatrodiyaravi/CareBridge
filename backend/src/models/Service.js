import mongoose from 'mongoose'

export const serviceCategories = [
  'grocery',
  'transportation',
  'elderly-care',
  'other',
]

const serviceImageSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2048,
      match: /^https:\/\//i,
    },
    publicId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 512,
    },
  },
  { _id: false },
)

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 160,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },
    category: {
      type: String,
      required: true,
      enum: serviceCategories,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 10000,
    },
    image: {
      type: serviceImageSchema,
      default: undefined,
    },
    requirements: {
      type: [
        {
          type: String,
          trim: true,
          maxlength: 250,
        },
      ],
      default: [],
      validate: {
        validator: (requirements) =>
          Array.isArray(requirements) &&
          requirements.length <= 25 &&
          requirements.every((requirement) => requirement.length > 0),
        message: 'A service can have at most 25 non-empty requirements.',
      },
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true },
)

serviceSchema.index({ slug: 1 }, { unique: true })
serviceSchema.index({ category: 1, status: 1 })
serviceSchema.index({ status: 1, createdAt: -1 })

const Service = mongoose.model('Service', serviceSchema)

export default Service
