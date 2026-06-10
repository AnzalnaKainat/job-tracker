import React from 'react'

const VARIANT_CLASSES = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  danger: 'btn-danger',
}

const SIZE_CLASSES = {
  sm: 'px-2.5 py-1.5 text-xs',
  md: '',
  lg: 'px-5 py-3 text-sm',
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: IconComp,
  className = '',
  ...props
}) => {
  return (
    <button
      className={`btn ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
        SIZE_CLASSES[size] || ''
      } ${className}`}
      {...props}
    >
      {IconComp && <IconComp size={15} />}
      {children}
    </button>
  )
}

export default Button
