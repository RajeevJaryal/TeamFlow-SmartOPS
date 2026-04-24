import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { signUp, signIn, logOut, fetchUserProfile } from '../../firebase/authService'
import { auth } from '../../firebase/config'
 
export const registerUser = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try { return await signUp(data) }
  catch (e) { return rejectWithValue(e.message) }
})
 
export const loginUser = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try { return await signIn(data) }
  catch (e) { return rejectWithValue(e.message) }
})
 
export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await logOut()
})
 
export const loadUser = createAsyncThunk('auth/loadUser', async (_, { rejectWithValue }) => {
  try {
    const u = auth.currentUser
    if (!u) return null
    return await fetchUserProfile(u.uid)
  } catch (e) { return rejectWithValue(e.message) }
})
 
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    loading: false,
    initialized: false,
    error: null,
  },
  reducers: {
    setUser: (state, action) => { state.user = action.payload; state.initialized = true },
    clearError: (state) => { state.error = null },
  },
  extraReducers: (b) => {
    const pending = (s) => { s.loading = true; s.error = null }
    const rejected = (s, a) => { s.loading = false; s.error = a.payload || a.error.message }
 
    b.addCase(registerUser.pending, pending)
    b.addCase(registerUser.fulfilled, (s, a) => { s.loading = false; s.user = a.payload })
    b.addCase(registerUser.rejected, rejected)
 
    b.addCase(loginUser.pending, pending)
    b.addCase(loginUser.fulfilled, (s, a) => { s.loading = false; s.user = a.payload })
    b.addCase(loginUser.rejected, rejected)
 
    b.addCase(logoutUser.fulfilled, (s) => { s.user = null })
 
    b.addCase(loadUser.fulfilled, (s, a) => { s.user = a.payload; s.initialized = true })
    b.addCase(loadUser.rejected, (s) => { s.initialized = true })
  },
})
 
export const { setUser, clearError } = authSlice.actions
export default authSlice.reducer
 