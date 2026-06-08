import { useEffect, useMemo, useCallback } from 'react'
import { useAppDispatch, useAppSelector } from './useRedux'
import {
  fetchJobs,
  createJob,
  editJob,
  removeJob,
  setSearch,
  setStatusFilter,
  setSortBy,
  resetFilters,
  setViewMode,
} from '../redux/slices/jobsSlice'
import { JOB_STATUSES } from '../constants'

export const useJobs = () => {
  const dispatch = useAppDispatch()
  const { items, status, error, filters, viewMode } = useAppSelector((state) => state.jobs)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchJobs())
  }, [status, dispatch])

  const filteredJobs = useMemo(() => {
    let result = [...items]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (j) => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q)
      )
    }

    if (filters.status !== 'All') {
      result = result.filter((j) => j.status === filters.status)
    }

    if (filters.sortBy === 'date') {
      result.sort((a, b) => new Date(b.applied) - new Date(a.applied))
    } else if (filters.sortBy === 'company') {
      result.sort((a, b) => a.company.localeCompare(b.company))
    } else if (filters.sortBy === 'status') {
      result.sort((a, b) => JOB_STATUSES.indexOf(a.status) - JOB_STATUSES.indexOf(b.status))
    }

    return result
  }, [items, filters])

  return {
    jobs: items,
    filteredJobs,
    isLoading: status === 'loading',
    error,
    filters,
    viewMode,
    addJob: useCallback((payload) => dispatch(createJob(payload)), [dispatch]),
    updateJob: useCallback((id, payload) => dispatch(editJob({ id, payload })), [dispatch]),
    deleteJob: useCallback((id) => dispatch(removeJob(id)), [dispatch]),
    setSearch: useCallback((v) => dispatch(setSearch(v)), [dispatch]),
    setStatusFilter: useCallback((v) => dispatch(setStatusFilter(v)), [dispatch]),
    setSortBy: useCallback((v) => dispatch(setSortBy(v)), [dispatch]),
    resetFilters: useCallback(() => dispatch(resetFilters()), [dispatch]),
    setViewMode: useCallback((v) => dispatch(setViewMode(v)), [dispatch]),
  }
}

export default useJobs
