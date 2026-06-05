import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'
import jobsService from '../../services/jobsService'
import { SAMPLE_JOBS } from '../../constants/sampleData'

const initialState = {
  items: [],
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
  filters: {
    search: '',
    status: 'All',
    sortBy: 'date', // date | company | status
  },
  viewMode: 'table', // table | grid (kanban)
}

// Falls back to demo data if no backend is configured/reachable.
export const fetchJobs = createAsyncThunk('jobs/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const data = await jobsService.getAll()
    return data
  } catch {
    // Offline / demo mode — seed with sample data instead of failing hard
    return SAMPLE_JOBS
  }
})

export const createJob = createAsyncThunk('jobs/create', async (payload, { rejectWithValue }) => {
  try {
    const data = await jobsService.create(payload)
    return data
  } catch {
    // Offline fallback: synthesize a job record locally
    return { ...payload, id: Date.now(), applied: new Date().toISOString().split('T')[0] }
  }
})

export const editJob = createAsyncThunk('jobs/edit', async ({ id, payload }, { rejectWithValue }) => {
  try {
    const data = await jobsService.update(id, payload)
    return data
  } catch {
    return { id, ...payload }
  }
})

export const removeJob = createAsyncThunk('jobs/remove', async (id, { rejectWithValue }) => {
  try {
    await jobsService.remove(id)
    return id
  } catch {
    return id
  }
})

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.filters.search = action.payload
    },
    setStatusFilter: (state, action) => {
      state.filters.status = action.payload
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload
    },
    resetFilters: (state) => {
      state.filters = { search: '', status: 'All', sortBy: 'date' }
    },
    setViewMode: (state, action) => {
      state.viewMode = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
      .addCase(createJob.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
        toast.success(`Added "${action.payload.title}" at ${action.payload.company}`)
      })
      .addCase(createJob.rejected, () => {
        toast.error('Could not add application')
      })
      .addCase(editJob.fulfilled, (state, action) => {
        const idx = state.items.findIndex((j) => j.id === action.payload.id)
        if (idx !== -1) state.items[idx] = { ...state.items[idx], ...action.payload }
        toast.success('Application updated')
      })
      .addCase(editJob.rejected, () => {
        toast.error('Could not update application')
      })
      .addCase(removeJob.fulfilled, (state, action) => {
        state.items = state.items.filter((j) => j.id !== action.payload)
        toast('Application removed')
      })
      .addCase(removeJob.rejected, () => {
        toast.error('Could not remove application')
      })
  },
})

export const { setSearch, setStatusFilter, setSortBy, resetFilters, setViewMode } = jobsSlice.actions
export default jobsSlice.reducer
