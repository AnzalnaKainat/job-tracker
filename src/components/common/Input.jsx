import React from 'react'

const Input = ({ label, error, hint, className = '', ...props }) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && <label className="label">{label}</label>}
      <input className={`input ${error ? 'border-red-400 focus:ring-red-50 focus:border-red-400' : ''}`} {...props} />
      {error && <p className="text-xs text-red-600 mt-1.5 font-medium">{error}</p>}
      {!error && hint && <p className="text-xs text-gray-400 mt-1.5">{hint}</p>}
    </div>
  )
}

export default Input
