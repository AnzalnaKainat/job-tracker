export const JOB_STATUSES = ['Applied', 'Screening', 'Interview', 'Offer', 'Rejected', 'Withdrawn']

export const STATUS_COLORS = {
  Applied: '#0ea5e9',
  Screening: '#a855f7',
  Interview: '#d97706',
  Offer: '#16a34a',
  Rejected: '#dc2626',
  Withdrawn: '#9ca3af',
}

export const STATUS_BADGE_CLASSES = {
  Applied: 'bg-sky-50 text-sky-700',
  Screening: 'bg-purple-50 text-purple-700',
  Interview: 'bg-amber-50 text-amber-700',
  Offer: 'bg-green-50 text-green-700',
  Rejected: 'bg-red-50 text-red-700',
  Withdrawn: 'bg-gray-50 text-gray-500',
}

export const WORK_TYPES = ['Remote', 'Hybrid', 'Onsite']

export const WORK_TYPE_CLASSES = {
  Remote: 'bg-green-50 text-green-700 border-green-200',
  Hybrid: 'bg-amber-50 text-amber-700 border-amber-200',
  Onsite: 'bg-blue-50 text-blue-700 border-blue-200',
}

export const PRIORITY_LEVELS = ['Low', 'Medium', 'High']

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api'

export const ROUTES = {
  LANDING: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  JOBS: '/jobs',
  ANALYTICS: '/analytics',
  SETTINGS: '/settings',
}
