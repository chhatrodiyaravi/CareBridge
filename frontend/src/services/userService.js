import { apiRequest } from './api.js'

export async function getUserProfile() {
  const result = await apiRequest('/users/profile')
  return result.data.user
}

export async function getUserDashboard() {
  const result = await apiRequest('/users/dashboard')
  return result.data
}

export async function updateUserProfile(profile) {
  const result = await apiRequest('/users/profile', {
    method: 'PUT',
    body: profile,
  })
  return result.data.user
}
