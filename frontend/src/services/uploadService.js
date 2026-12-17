import { apiRequest } from './api.js'

function imageFormData(file) {
  const formData = new FormData()
  formData.append('image', file)
  return formData
}

export async function uploadProfileImage(file) {
  const result = await apiRequest('/uploads/profile-image', {
    method: 'POST',
    body: imageFormData(file),
  })
  return result.data
}

export async function deleteProfileImage() {
  const result = await apiRequest('/uploads/profile-image', {
    method: 'DELETE',
  })
  return result.data
}

export async function uploadServiceImage(file) {
  const result = await apiRequest('/uploads/service-image', {
    method: 'POST',
    body: imageFormData(file),
  })
  return result.data.image
}

export async function deleteServiceImage(publicId) {
  return apiRequest(
    `/uploads/service-image/${encodeURIComponent(publicId)}`,
    { method: 'DELETE' },
  )
}
