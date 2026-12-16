import mongoose from 'mongoose'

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
      unique: true,
    },
    folder: {
      type: String,
      required: true,
      enum: ['carebridge/services'],
      default: 'carebridge/services',
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true },
)

const ServiceImage = mongoose.model('ServiceImage', serviceImageSchema)

export default ServiceImage
