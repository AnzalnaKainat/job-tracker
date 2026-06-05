import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  sidebarOpen: false,
  activeModal: null, // 'addJob' | 'editJob' | 'deleteJob' | null
  modalPayload: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    closeSidebar: (state) => {
      state.sidebarOpen = false
    },
    openModal: (state, action) => {
      state.activeModal = action.payload.modal
      state.modalPayload = action.payload.data || null
    },
    closeModal: (state) => {
      state.activeModal = null
      state.modalPayload = null
    },
  },
})

export const { toggleSidebar, closeSidebar, openModal, closeModal } = uiSlice.actions
export default uiSlice.reducer
