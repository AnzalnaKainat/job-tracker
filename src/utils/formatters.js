export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export const daysAgo = (dateStr) => {
  if (!dateStr) return ''
  const diff = Math.floor((Date.now() - new Date(dateStr)) / (1000 * 60 * 60 * 24))
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  return `${diff}d ago`
}

export const getInitials = (name = '') =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

const LOGO_COLORS = ['#4f46e5', '#7c3aed', '#dc2626', '#d97706', '#16a34a', '#0ea5e9', '#ec4899', '#f97316']

export const getLogoColor = (name = '', overrideColor) => {
  if (overrideColor) return overrideColor
  const idx = name.charCodeAt(0) % LOGO_COLORS.length
  return LOGO_COLORS[idx]
}
