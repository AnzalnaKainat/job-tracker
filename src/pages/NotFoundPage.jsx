import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../constants'
import { useAuth } from '../hooks/useAuth'

const NotFoundPage = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-10">
      <div className="text-[80px] font-black text-gray-200 tracking-tight leading-none">404</div>
      <h1 className="text-[22px] font-extrabold text-gray-900 mt-3 mb-2">Page not found</h1>
      <p className="text-sm text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
      <button
        className="btn btn-primary"
        onClick={() => navigate(isAuthenticated ? ROUTES.DASHBOARD : ROUTES.LANDING)}
      >
        ← Back to {isAuthenticated ? 'Dashboard' : 'Home'}
      </button>
    </div>
  )
}

export default NotFoundPage
