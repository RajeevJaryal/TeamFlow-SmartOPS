import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchActivityLogs } from '../../firebase/activityService'
 
export const loadActivityLogs = createAsyncThunk('activity/load', async (count, { rejectWithValue }) => {
  try { return await fetchActivityLogs(count) }
  catch (e) { return rejectWithValue(e.message) }
})
 
const activitySlice = createSlice({
  name: 'activity',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(loadActivityLogs.pending, (s) => { s.loading = true })
    b.addCase(loadActivityLogs.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
    b.addCase(loadActivityLogs.rejected, (s, a) => { s.loading = false; s.error = a.payload })
  },
})
 
export default activitySlice.reducer
 