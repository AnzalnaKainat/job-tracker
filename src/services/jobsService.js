import api from './api'

export const jobsService = {
  getAll: (params) => api.get('/jobs', { params }).then((res) => res.data),
  getById: (id) => api.get(`/jobs/${id}`).then((res) => res.data),
  create: (payload) => api.post('/jobs', payload).then((res) => res.data),
  update: (id, payload) => api.patch(`/jobs/${id}`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/jobs/${id}`).then((res) => res.data),
}

export default jobsService
