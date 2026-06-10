import React from 'react'
import { STATUS_BADGE_CLASSES, STATUS_COLORS } from '../../constants'

const Badge = ({ status, children, className = '' }) => {
  const label = children || status
  const classes = STATUS_BADGE_CLASSES[status] || 'bg-gray-50 text-gray-600'
  const dotColor = STATUS_COLORS[status] || '#9ca3af'

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide ${classes} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: dotColor }} />
      {label}
    </span>
  )
}

export default Badge
