export const isValidEmail = (email = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export const validateLoginForm = ({ email, password }) => {
  const errors = {}
  if (!email) errors.email = 'Email is required'
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address'
  if (!password) errors.password = 'Password is required'
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters'
  return errors
}

export const validateRegisterForm = ({ name, email, password }) => {
  const errors = {}
  if (!name || name.trim().length < 2) errors.name = 'Enter your full name'
  if (!email) errors.email = 'Email is required'
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address'
  if (!password) errors.password = 'Password is required'
  else if (password.length < 8) errors.password = 'Password must be at least 8 characters'
  return errors
}

export const validateJobForm = ({ title, company }) => {
  const errors = {}
  if (!title || !title.trim()) errors.title = 'Job title is required'
  if (!company || !company.trim()) errors.company = 'Company is required'
  return errors
}
