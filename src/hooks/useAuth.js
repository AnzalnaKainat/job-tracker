import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from './useRedux'
import { loginUser, registerUser, logout as logoutAction } from '../redux/slices/authSlice'

export const useAuth = () => {
  const dispatch = useAppDispatch()
  const { user, isAuthenticated, status, error } = useAppSelector((state) => state.auth)

  const login = useCallback(
    async (credentials) => {
      const action = await dispatch(loginUser(credentials))
      return { error: action.type.endsWith('rejected') ? action.payload : null }
    },
    [dispatch]
  )
  const register = useCallback(
    async (payload) => {
      const action = await dispatch(registerUser(payload))
      return { error: action.type.endsWith('rejected') ? action.payload : null }
    },
    [dispatch]
  )
  const logout = useCallback(() => dispatch(logoutAction()), [dispatch])

  return {
    user,
    isAuthenticated,
    isLoading: status === 'loading',
    error,
    login,
    register,
    logout,
  }
}

export default useAuth
