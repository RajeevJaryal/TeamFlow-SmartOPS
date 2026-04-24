// src/store/slices/uiSlice.jsx
import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarOpen: true,
    mobileMenuOpen: false,
    taskModalOpen: false,
    taskFormOpen: false,
    editingTask: null,
  },
  reducers: {
    toggleSidebar:    (s) => { s.sidebarOpen = !s.sidebarOpen },
    openMobileMenu:   (s) => { s.mobileMenuOpen = true },
    closeMobileMenu:  (s) => { s.mobileMenuOpen = false },
    toggleMobileMenu: (s) => { s.mobileMenuOpen = !s.mobileMenuOpen },
    openTaskModal:    (s, a) => { s.taskModalOpen = true;  s.editingTask = a.payload || null },
    closeTaskModal:   (s) => {   s.taskModalOpen = false; s.editingTask = null },
    openTaskForm:     (s, a) => { s.taskFormOpen = true;   s.editingTask = a.payload || null },
    closeTaskForm:    (s) => {   s.taskFormOpen = false;  s.editingTask = null },
  },
})

export const {
  toggleSidebar, openMobileMenu, closeMobileMenu, toggleMobileMenu,
  openTaskModal, closeTaskModal, openTaskForm, closeTaskForm,
} = uiSlice.actions
export default uiSlice.reducer