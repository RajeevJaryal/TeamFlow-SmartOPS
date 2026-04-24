import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchAllUsers, updateUserRole, toggleUserActive } from '../../firebase/userService'
 
export const loadUsers = createAsyncThunk('users/load', async (_, { rejectWithValue }) => {
  try { return await fetchAllUsers() }
  catch (e) { return rejectWithValue(e.message) }
})
 
export const changeUserRole = createAsyncThunk('users/changeRole', async ({ uid, role }, { rejectWithValue }) => {
  try {
    await updateUserRole(uid, role)
    return { uid, role }
  } catch (e) { return rejectWithValue(e.message) }
})
 
export const toggleActive = createAsyncThunk('users/toggleActive', async ({ uid, isActive }, { rejectWithValue }) => {
  try {
    await toggleUserActive(uid, isActive)
    return { uid, isActive }
  } catch (e) { return rejectWithValue(e.message) }
})
 
const usersSlice = createSlice({
  name: 'users',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(loadUsers.pending, (s) => { s.loading = true; s.error = null })
    b.addCase(loadUsers.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
    b.addCase(loadUsers.rejected, (s, a) => { s.loading = false; s.error = a.payload })
 
    b.addCase(changeUserRole.fulfilled, (s, a) => {
      const u = s.items.find(u => u.uid === a.payload.uid)
      if (u) u.role = a.payload.role
    })
 
    b.addCase(toggleActive.fulfilled, (s, a) => {
      const u = s.items.find(u => u.uid === a.payload.uid)
      if (u) u.isActive = a.payload.isActive
    })
  },
})
 
export default usersSlice.reducer