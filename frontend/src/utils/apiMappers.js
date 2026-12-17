import {
  CarFront,
  HandHeart,
  ShoppingBasket,
  Users,
} from 'lucide-react'

const requestStatusLabels = {
  pending: 'Pending',
  accepted: 'Accepted',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  rejected: 'Rejected',
}

const categoryLabels = {
  grocery: 'Grocery Assistance',
  transportation: 'Transportation',
  'elderly-care': 'Elderly Care',
  other: 'Other Community Help',
}
const serviceIcons = {
  grocery: ShoppingBasket,
  transportation: CarFront,
  'elderly-care': HandHeart,
  other: Users,
}

function dateOnly(value) {
  return value ? String(value).slice(0, 10) : ''
}

export function mapUser(user = {}) {
  return {
    id: user.id || user._id || '',
    fullName: user.name || '',
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    address: user.address || '',
    city: user.city || '',
    state: user.state || '',
    pinCode: user.pincode || '',
    profileImage: user.profileImage || null,
    role: user.role || '',
    status: user.accountStatus === 'suspended' ? 'Suspended' : 'Active',
    accountStatus: user.accountStatus || '',
    volunteerApprovalStatus: user.volunteerApprovalStatus || '',
    registrationDate: user.createdAt || '',
    createdAt: user.createdAt || '',
  }
}

export function mapVolunteer(volunteer = {}) {
  const user = mapUser(volunteer.user || {})
  const days = volunteer.availability?.days || []
  const timeSlots = volunteer.availability?.timeSlots || []
  const statusLabels = {
    approved: 'Approved',
    pending: 'Pending',
    rejected: 'Rejected',
  }

  return {
    id: volunteer.id || volunteer._id || '',
    userId: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    profileImage: user.profileImage,
    address: user.address,
    city: volunteer.serviceLocation?.city || user.city,
    state: volunteer.serviceLocation?.state || user.state,
    pinCode: volunteer.serviceLocation?.pincode || user.pinCode,
    categories: volunteer.skills || [],
    availability: [...days, ...timeSlots].join(', '),
    availabilityData: { days, timeSlots },
    introduction: volunteer.bio || '',
    completedTasks: 0,
    activeTasks: 0,
    registrationDate: volunteer.applicationSubmittedAt || volunteer.createdAt || '',
    approvalStatus: volunteer.approvalStatus || 'pending',
    status: statusLabels[volunteer.approvalStatus] || 'Pending',
    accountStatus: user.status,
    reviewedAt: volunteer.reviewedAt || null,
    rejectionReason: volunteer.rejectionReason || '',
    user,
  }
}

export function mapRequest(request = {}) {
  const service = request.service && typeof request.service === 'object'
    ? request.service
    : {}
  const user = request.user && typeof request.user === 'object'
    ? request.user
    : null
  const assignedVolunteer =
    request.assignedVolunteer && typeof request.assignedVolunteer === 'object'
      ? request.assignedVolunteer
      : null
  const location = request.location || {}

  return {
    id: request.id || request._id || '',
    title: service.title || 'Service request',
    category: categoryLabels[service.category] || service.category || '',
    categoryId: service.category || '',
    serviceId: service.id || service._id || request.service || '',
    service,
    icon: serviceIcons[service.category] || HandHeart,
    status: requestStatusLabels[request.status] || request.status || '',
    description: request.description || '',
    address: location.address || '',
    city: location.city || '',
    state: location.state || '',
    pinCode: location.pincode || '',
    area: location.city || '',
    preferredDate: dateOnly(request.requestedDate),
    preferredTime: request.timeSlot || '',
    submissionDate: request.createdAt || '',
    postedDate: request.createdAt || '',
    acceptedDate: request.acceptedAt || '',
    inProgressDate: request.startedAt || '',
    completedDate: request.completedAt || '',
    requesterId: user?.id || user?._id || '',
    requesterName: user?.name || '',
    requesterEmail: user?.email || '',
    requesterPhone: user?.phone || '',
    volunteerId:
      assignedVolunteer?.id || assignedVolunteer?._id || null,
    volunteer: assignedVolunteer
      ? {
          name: assignedVolunteer.name || '',
          contact: assignedVolunteer.phone || '',
          email: assignedVolunteer.email || '',
        }
      : null,
    cancellationReason: request.cancellationReason || '',
    rejectionReason: request.rejectionReason || '',
    releaseHistory: request.releaseHistory || [],
    internalNotes: [],
    hours: null,
  }
}

export function mapService(service = {}) {
  return {
    ...service,
    id: service.id || service._id || '',
    imageUrl: service.image?.url || '',
    categoryLabel: categoryLabels[service.category] || service.category || '',
    shortDescription: service.shortDescription || service.description || '',
    icon: serviceIcons[service.category] || HandHeart,
  }
}

export function toBackendStatus(status) {
  const values = {
    Pending: 'pending',
    Accepted: 'accepted',
    'In Progress': 'in_progress',
    Completed: 'completed',
    Cancelled: 'cancelled',
    Rejected: 'rejected',
  }
  return values[status] || status
}
