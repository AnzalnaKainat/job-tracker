import React, { useState } from 'react'
import Input from '../common/Input'
import Button from '../common/Button'
import { validateRegisterForm } from '../../utils/validators'

const RegisterForm = ({ onSubmit, isLoading }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }))

  const handleSubmit = () => {
    const validationErrors = validateRegisterForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit(form)
  }

  return (
    <div>
      <Input
        label="Full Name"
        placeholder="Anzalna Kainat"
        value={form.name}
        onChange={set('name')}
        error={errors.name}
      />
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={form.email}
        onChange={set('email')}
        error={errors.email}
      />
      <Input
        label="Password"
        type="password"
        placeholder="Min. 8 characters"
        value={form.password}
        onChange={set('password')}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        error={errors.password}
      />
      <Button variant="primary" className="w-full py-2.5" onClick={handleSubmit} disabled={isLoading}>
        {isLoading ? 'Creating account...' : 'Create account'}
      </Button>
    </div>
  )
}

export default RegisterForm
