import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: false,
  toast: {
    show: false,
    message: '',
    type: 'info', // 'success' | 'error' | 'info' | 'warning'
  },
  theme: 'light',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openSidebar: (state) => {
      state.sidebarOpen = true;
    },
    closeSidebar: (state) => {
      state.sidebarOpen = false;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    showToast: (state, action) => {
      const { message, type = 'info' } = action.payload;
      state.toast = { show: true, message, type };
    },
    hideToast: (state) => {
      state.toast = { ...state.toast, show: false };
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
  },
});

export const {
  openSidebar,
  closeSidebar,
  toggleSidebar,
  showToast,
  hideToast,
  setTheme,
} = uiSlice.actions;

// Selectors
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;
export const selectToast = (state) => state.ui.toast;
export const selectTheme = (state) => state.ui.theme;

export default uiSlice.reducer;

