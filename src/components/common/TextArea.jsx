import React from 'react'

const TextArea = ({ label, error, className = '', rows = 3, ...props }) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && <label className="label">{label}</label>}
      <textarea rows={rows} className={`input resize-y ${error ? 'border-red-400' : ''}`} {...props} />
      {error && <p className="text-xs text-red-600 mt-1.5 font-medium">{error}</p>}
    </div>
  )
}

export default TextArea
