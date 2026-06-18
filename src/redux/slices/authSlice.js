import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'
import authService from '../../services/authService'

const storedUser = (() => {
  try {
    const raw = localStorage.getItem('jobflow_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
})()

const initialState = {
  user: storedUser,
  token: localStorage.getItem('jobflow_token') || null,
  isAuthenticated: !!localStorage.getItem('jobflow_token'),
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
}

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    // Demo-mode fallback when no backend is connected
    if (credentials.demo) {
      return {
        user: { name: 'Anzalna Kainat', email: 'demo@jobflow.app', role: 'Job Seeker' },
        token: 'demo-token',
      }
    }
    const data = await authService.login(credentials)
    return data
  } catch (err) {
    return rejectWithValue(err.message || 'Invalid email or password')
  }
})

export const registerUser = createAsyncThunk(
  'auth/register',
  async (payload, { rejectWithValue }) => {
    try {
      const data = await authService.register(payload)
      return data
    } catch {
      // Offline / demo fallback when no backend is connected
      return {
        user: { name: payload.name, email: payload.email, role: 'Job Seeker' },
        token: 'demo-token-' + Date.now(),
      }
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('jobflow_token')
      localStorage.removeItem('jobflow_user')
      toast('Logged out successfully')
    },
    clearAuthError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
        localStorage.setItem('jobflow_token', action.payload.token)
        localStorage.setItem('jobflow_user', JSON.stringify(action.payload.user))
        toast.success(`Welcome back, ${action.payload.user.name.split(' ')[0]}!`)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
        toast.error(action.payload || 'Login failed')
      })
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
        localStorage.setItem('jobflow_token', action.payload.token)
        localStorage.setItem('jobflow_user', JSON.stringify(action.payload.user))
        toast.success(`Account created! Welcome, ${action.payload.user.name.split(' ')[0]}`)
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
        toast.error(action.payload || 'Registration failed')
      })
  },
})

export const { logout, clearAuthError } = authSlice.actions
export default authSlice.reducer
