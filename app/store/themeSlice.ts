// src/store/themeSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemeColor = "red" | "purple" | "green";
export type ThemeMode = "light" | "dark";

interface ThemeState {
  color: ThemeColor;
  mode: ThemeMode;
}

const initialState: ThemeState = {
  color: "purple",
  mode: "dark",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setColor: (state, action: PayloadAction<ThemeColor>) => {
      state.color = action.payload;
    },
    toggleMode: (state) => {
      state.mode = state.mode === "dark" ? "light" : "dark";
    },
  },
});

export const { setColor, toggleMode } = themeSlice.actions;
export default themeSlice.reducer;
