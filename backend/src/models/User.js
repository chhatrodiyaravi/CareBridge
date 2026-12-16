import bcrypt from 'bcrypt'
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
      default: '',
    },
    address: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    city: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    state: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    pincode: {
      type: String,
      trim: true,
      validate: {
        validator: (value) => !value || /^\d{6}$/.test(value),
        message: 'Pincode must contain exactly 6 digits.',
      },
      default: '',
    },
    profileImage: {
      type: mongoose.Schema.Types.Mixed,
      default: () => ({ url: '', publicId: '' }),
      validate: {
        validator(value) {
          if (typeof value === 'string') {
            return value === '' || /^https:\/\//i.test(value)
          }

          return (
            value !== null &&
            typeof value === 'object' &&
            !Array.isArray(value) &&
            typeof value.url === 'string' &&
            value.url.length <= 2048 &&
            (!value.url || /^https:\/\//i.test(value.url)) &&
            typeof value.publicId === 'string' &&
            value.publicId.length <= 512
          )
        },
        message: 'Profile image must contain a valid HTTPS URL and public ID.',
      },
    },
    role: {
      type: String,
      enum: ['user', 'volunteer', 'admin'],
      default: 'user',
      immutable: true,
    },
    accountStatus: {
      type: String,
      enum: ['active', 'suspended'],
      default: 'active',
    },
    volunteerApprovalStatus: {
      type: String,
      enum: ['not_applicable', 'pending', 'approved', 'rejected'],
      default: 'not_applicable',
    },
    tokenVersion: {
      type: Number,
      default: 0,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, returned) {
        delete returned.password
        delete returned.tokenVersion
        delete returned.__v
        return returned
      },
    },
  },
)

userSchema.index({ role: 1, accountStatus: 1 })

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) {
    return
  }

  this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password)
}

const User = mongoose.model('User', userSchema)

export default User
