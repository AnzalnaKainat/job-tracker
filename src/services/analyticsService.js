import api from './api'

export const analyticsService = {
  getSummary: () => api.get('/analytics/summary').then((res) => res.data),
  getMonthlyTrend: () => api.get('/analytics/monthly').then((res) => res.data),
  getStatusBreakdown: () => api.get('/analytics/status-breakdown').then((res) => res.data),
}

export default analyticsService
