import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  darkMode: false,
};

const preferences = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
  },
});

export const { toggleDarkMode } = preferences.actions;

export default preferences.reducer;
