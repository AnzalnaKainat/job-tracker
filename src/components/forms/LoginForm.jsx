import React, { useState } from 'react'
import Input from '../common/Input'
import Button from '../common/Button'
import { validateLoginForm } from '../../utils/validators'

const LoginForm = ({ onSubmit, isLoading }) => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }))

  const handleSubmit = () => {
    const validationErrors = validateLoginForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit(form)
  }

  return (
    <div>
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
        placeholder="••••••••"
        value={form.password}
        onChange={set('password')}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        error={errors.password}
      />
      <Button variant="primary" className="w-full py-2.5" onClick={handleSubmit} disabled={isLoading}>
        {isLoading ? 'Signing in...' : 'Sign in'}
      </Button>
    </div>
  )
}

export default LoginForm
