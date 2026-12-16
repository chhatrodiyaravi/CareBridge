import { toSafeUser } from './safeUser.js'

function safeId(value) {
  if (!value) {
    return null
  }

  return value._id ? value._id.toString() : value.toString()
}

export function toSafeVolunteer(volunteer, userOverride) {
  const user = userOverride || volunteer.user
  const populatedUser =
    user && typeof user === 'object' && user._id ? toSafeUser(user) : null

  return {
    id: volunteer._id.toString(),
    user: populatedUser || safeId(user),
    bio: volunteer.bio,
    skills: volunteer.skills,
    availability: {
      days: volunteer.availability?.days || [],
      timeSlots: volunteer.availability?.timeSlots || [],
    },
    serviceLocation: {
      city: volunteer.serviceLocation?.city || '',
      state: volunteer.serviceLocation?.state || '',
      pincode: volunteer.serviceLocation?.pincode || '',
    },
    approvalStatus: volunteer.approvalStatus,
    applicationSubmittedAt: volunteer.applicationSubmittedAt,
    reviewedAt: volunteer.reviewedAt,
    reviewedBy: safeId(volunteer.reviewedBy),
    rejectionReason: volunteer.rejectionReason,
    createdAt: volunteer.createdAt,
    updatedAt: volunteer.updatedAt,
  }
}
