import { apiRequest } from './api.js'

export async function getVolunteerProfile() {
  const result = await apiRequest('/volunteers/profile')
  return result.data.volunteer
}

export async function getVolunteerStatus() {
  const result = await apiRequest('/volunteers/status')
  return result.data
}

export async function submitVolunteerApplication(application) {
  const result = await apiRequest('/volunteers/application', {
    method: 'POST',
    body: application,
  })
  return result.data.volunteer
}

export async function updateVolunteerProfile(profile) {
  const result = await apiRequest('/volunteers/profile', {
    method: 'PUT',
    body: profile,
  })
  return result.data.volunteer
}

export async function updateVolunteerAvailability(availability) {
  const result = await apiRequest('/volunteers/availability', {
    method: 'PUT',
    body: availability,
  })
  return result.data.volunteer
}

export async function getVolunteerDashboard() {
  const result = await apiRequest('/volunteers/dashboard')
  return result.data
}
