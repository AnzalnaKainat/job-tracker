import React from 'react'
import { Outlet } from 'react-router-dom'

const AuthLayout = () => (
  <div className="min-h-screen flex items-center justify-center bg-surface-subtle px-6">
    <Outlet />
  </div>
)

export default AuthLayout
