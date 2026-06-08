import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './useRedux'
import { fetchMonthlyTrend } from '../redux/slices/analyticsSlice'

export const useAnalytics = () => {
  const dispatch = useAppDispatch()
  const { monthlyTrend, status, error } = useAppSelector((state) => state.analytics)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchMonthlyTrend())
  }, [status, dispatch])

  return { monthlyTrend, isLoading: status === 'loading', error }
}

export default useAnalytics
