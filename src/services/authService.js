import api from './api'

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials).then((res) => res.data),
  register: (payload) => api.post('/auth/register', payload).then((res) => res.data),
  logout: () => api.post('/auth/logout').then((res) => res.data),
  getCurrentUser: () => api.get('/auth/me').then((res) => res.data),
  updateProfile: (payload) => api.patch('/auth/me', payload).then((res) => res.data),
}

export default authService
