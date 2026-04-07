import { createSlice } from '@reduxjs/toolkit';

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: localStorage.getItem('theme_mode') || 'dark',
  },
  reducers: {
    setTheme(state, action) {
      state.mode = action.payload;
      localStorage.setItem('theme_mode', action.payload);
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
