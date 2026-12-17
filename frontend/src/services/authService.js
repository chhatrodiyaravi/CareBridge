import { apiRequest } from './api.js'

export async function login(credentials) {
  const result = await apiRequest('/auth/login', {
    method: 'POST',
    body: credentials,
  })
  return result.data.user
}

export async function registerAccount(account) {
  const result = await apiRequest('/auth/register', {
    method: 'POST',
    body: account,
  })
  return result.data.user
}

export async function logout() {
  return apiRequest('/auth/logout', { method: 'POST' })
}

export async function getCurrentUser() {
  const result = await apiRequest('/auth/me')
  return result.data.user
}
