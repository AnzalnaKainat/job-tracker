import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import analyticsService from '../../services/analyticsService'
import { MONTHLY_TREND } from '../../constants/sampleData'

const initialState = {
  monthlyTrend: [],
  status: 'idle',
  error: null,
}

export const fetchMonthlyTrend = createAsyncThunk('analytics/fetchMonthlyTrend', async () => {
  try {
    const data = await analyticsService.getMonthlyTrend()
    return data
  } catch {
    return MONTHLY_TREND
  }
})

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMonthlyTrend.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchMonthlyTrend.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.monthlyTrend = action.payload
      })
      .addCase(fetchMonthlyTrend.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export default analyticsSlice.reducer
