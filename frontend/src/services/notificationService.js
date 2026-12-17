import { apiRequest, queryString } from './api.js'

export async function listNotifications(filters = {}) {
  const result = await apiRequest(`/notifications${queryString(filters)}`)
  return result.data
}

export async function getUnreadNotificationCount() {
  const result = await apiRequest('/notifications/unread-count')
  return result.data.count
}

export async function markNotificationRead(id) {
  await apiRequest(`/notifications/${encodeURIComponent(id)}/read`, {
    method: 'PATCH',
  })
}

export async function markAllNotificationsRead() {
  await apiRequest('/notifications/read-all', { method: 'PATCH' })
}

export async function deleteNotification(id) {
  await apiRequest(`/notifications/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}
