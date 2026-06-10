import React from 'react'
import { getInitials, getLogoColor } from '../../utils/formatters'

const CompanyLogo = ({ name, color, size = 36 }) => {
  const bg = getLogoColor(name, color)
  return (
    <div
      className="flex items-center justify-center rounded-lg text-white font-extrabold flex-shrink-0"
      style={{ width: size, height: size, background: bg, fontSize: size * 0.35 }}
    >
      {getInitials(name)}
    </div>
  )
}

export default CompanyLogo
