import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { createTask, updateTask, deleteTask, fetchTasks, addComment } from '../../firebase/taskService'
 
export const loadTasks = createAsyncThunk('tasks/load', async (filters, { rejectWithValue }) => {
  try { return await fetchTasks(filters) }
  catch (e) { return rejectWithValue(e.message) }
})
 
export const addTask = createAsyncThunk('tasks/add', async ({ data, actor }, { rejectWithValue }) => {
  try { return await createTask(data, actor) }
  catch (e) { return rejectWithValue(e.message) }
})
 
export const editTask = createAsyncThunk('tasks/edit', async ({ taskId, updates, actor }, { rejectWithValue }) => {
  try {
    await updateTask(taskId, updates, actor)
    return { taskId, updates }
  } catch (e) { return rejectWithValue(e.message) }
})
 
export const removeTask = createAsyncThunk('tasks/remove', async ({ taskId, actor }, { rejectWithValue }) => {
  try {
    await deleteTask(taskId, actor)
    return taskId
  } catch (e) { return rejectWithValue(e.message) }
})
 
export const postComment = createAsyncThunk('tasks/comment', async ({ taskId, comment, actor }, { rejectWithValue }) => {
  try {
    const c = await addComment(taskId, comment, actor)
    return { taskId, comment: c }
  } catch (e) { return rejectWithValue(e.message) }
})
 
const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    loading: false,
    error: null,
    filter: { status: '', priority: '', search: '' },
    selectedTask: null,
  },
  reducers: {
    setFilter: (s, a) => { s.filter = { ...s.filter, ...a.payload } },
    setSelectedTask: (s, a) => { s.selectedTask = a.payload },
  },
  extraReducers: (b) => {
    b.addCase(loadTasks.pending, (s) => { s.loading = true; s.error = null })
    b.addCase(loadTasks.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
    b.addCase(loadTasks.rejected, (s, a) => { s.loading = false; s.error = a.payload })
 
    b.addCase(addTask.fulfilled, (s, a) => { s.items.unshift(a.payload) })
 
    b.addCase(editTask.fulfilled, (s, a) => {
      const idx = s.items.findIndex(t => t.id === a.payload.taskId)
      if (idx >= 0) s.items[idx] = { ...s.items[idx], ...a.payload.updates, updatedAt: new Date().toISOString() }
      if (s.selectedTask?.id === a.payload.taskId)
        s.selectedTask = { ...s.selectedTask, ...a.payload.updates }
    })
 
    b.addCase(removeTask.fulfilled, (s, a) => {
      s.items = s.items.filter(t => t.id !== a.payload)
      if (s.selectedTask?.id === a.payload) s.selectedTask = null
    })
 
    b.addCase(postComment.fulfilled, (s, a) => {
      const t = s.items.find(t => t.id === a.payload.taskId)
      if (t) t.comments = [...(t.comments || []), a.payload.comment]
      if (s.selectedTask?.id === a.payload.taskId)
        s.selectedTask.comments = [...(s.selectedTask.comments || []), a.payload.comment]
    })
  },
})
 
export const { setFilter, setSelectedTask } = tasksSlice.actions
export default tasksSlice.reducer
 