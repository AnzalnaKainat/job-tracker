import React from 'react'
import { useNavigate } from 'react-router-dom'
import RegisterForm from '../components/forms/RegisterForm'
import { useAuth } from '../hooks/useAuth'
import { ROUTES } from '../constants'

const RegisterPage = () => {
  const { register, isLoading } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (payload) => {
    const result = await register(payload)
    if (!result.error) navigate(ROUTES.DASHBOARD)
  }

  return (
    <div className="bg-white border border-surface-border rounded-2xl p-9 w-full max-w-[400px] shadow-cardHover">
      <div className="flex items-center justify-center gap-2.5 mb-7">
        <div className="w-[30px] h-[30px] rounded-lg bg-gradient-to-br from-accent-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
          J
        </div>
        <span className="text-base font-bold text-gray-900">JobFlow</span>
      </div>
      <h1 className="text-xl font-extrabold text-gray-900 text-center mb-1.5">Create your account</h1>
      <p className="text-[13.5px] text-gray-500 text-center mb-7">Start tracking your job search today.</p>

      <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />

      <div className="text-center text-[13px] text-gray-500 mt-5">
        Already have an account?{' '}
        <span
          onClick={() => navigate(ROUTES.LOGIN)}
          className="text-accent-600 font-semibold cursor-pointer hover:underline"
        >
          Sign in
        </span>
      </div>
    </div>
  )
}

export default RegisterPage
