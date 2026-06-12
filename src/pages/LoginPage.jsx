import React from 'react'
import { useNavigate } from 'react-router-dom'
import LoginForm from '../components/forms/LoginForm'
import { useAuth } from '../hooks/useAuth'
import { ROUTES } from '../constants'

const LoginPage = () => {
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (credentials) => {
    const result = await login(credentials)
    if (!result.error) navigate(ROUTES.DASHBOARD)
  }

  const handleDemo = async () => {
    const result = await login({ demo: true })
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
      <h1 className="text-xl font-extrabold text-gray-900 text-center mb-1.5">Welcome back</h1>
      <p className="text-[13.5px] text-gray-500 text-center mb-7">Sign in to your account to continue.</p>

      <LoginForm onSubmit={handleSubmit} isLoading={isLoading} />

      <div className="text-center text-[13px] text-gray-500 mt-5">
        Don't have an account?{' '}
        <span
          onClick={() => navigate(ROUTES.REGISTER)}
          className="text-accent-600 font-semibold cursor-pointer hover:underline"
        >
          Sign up
        </span>
      </div>

      <div className="text-center text-xs text-gray-400 my-4 relative">
        <span className="bg-white px-3 relative z-10">or try the demo</span>
        <div className="absolute top-1/2 left-0 right-0 h-px bg-surface-border -translate-y-1/2" />
      </div>

      <button onClick={handleDemo} className="btn btn-secondary w-full">
        Continue with demo account →
      </button>
    </div>
  )
}

export default LoginPage
