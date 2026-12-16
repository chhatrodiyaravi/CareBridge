export function toSafeUser(user) {
  const profileImage =
    typeof user.profileImage === 'string'
      ? { url: user.profileImage, publicId: '' }
      : user.profileImage || { url: '', publicId: '' }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    city: user.city,
    state: user.state,
    pincode: user.pincode || '',
    profileImage: {
      url: profileImage.url || '',
      publicId: profileImage.publicId || '',
    },
    role: user.role,
    accountStatus: user.accountStatus,
    volunteerApprovalStatus: user.volunteerApprovalStatus,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }
}
