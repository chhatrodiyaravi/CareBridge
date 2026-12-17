import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema(
  {
    request: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceRequest',
      required: true,
      unique: true,
    },
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true, maxlength: 2000, default: '' },
    isVisible: { type: Boolean, default: true },
    moderationNote: { type: String, trim: true, maxlength: 1000, default: '' },
  },
  { timestamps: true },
)

reviewSchema.index({ volunteer: 1, isVisible: 1, createdAt: -1 })
reviewSchema.index({ reviewer: 1, createdAt: -1 })

const Review = mongoose.model('Review', reviewSchema)

export default Review
