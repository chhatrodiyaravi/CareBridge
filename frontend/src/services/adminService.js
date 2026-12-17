import { apiRequest, queryString } from './api.js'

export async function getAdminProfile() {
  const result = await apiRequest('/admin/me')
  return result.data.user
}

export async function getAdminDashboard() {
  const result = await apiRequest('/admin/dashboard')
  return result.data
}

export async function listAdminUsers(filters = {}) {
  const result = await apiRequest(`/admin/users${queryString(filters)}`)
  return result.data
}

export async function listAdminVolunteers(filters = {}) {
  const result = await apiRequest(`/admin/volunteers${queryString(filters)}`)
  return result.data
}

export async function getAdminVolunteer(id) {
  const result = await apiRequest(`/admin/volunteers/${encodeURIComponent(id)}`)
  return result.data.volunteer
}

export async function setAdminUserStatus(id, accountStatus) {
  const result = await apiRequest(
    `/admin/users/${encodeURIComponent(id)}/status`,
    { method: 'PATCH', body: { accountStatus } },
  )
  return result.data.user
}

export async function approveVolunteer(id) {
  const result = await apiRequest(
    `/admin/volunteers/${encodeURIComponent(id)}/approve`,
    { method: 'PATCH' },
  )
  return result.data.volunteer
}

export async function rejectVolunteer(id, rejectionReason) {
  const result = await apiRequest(
    `/admin/volunteers/${encodeURIComponent(id)}/reject`,
    { method: 'PATCH', body: { rejectionReason } },
  )
  return result.data.volunteer
}
