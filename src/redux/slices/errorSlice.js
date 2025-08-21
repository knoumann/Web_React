import { createSlice } from "@reduxjs/toolkit";

const errorSlice = createSlice({
  name: "error",
  initialState: { message: "", isOpen: false, type: "" },
  reducers: {
    showToast: (state, action) => {
      if (!state.isOpen) {
        state.message = action.payload.message;
        state.type = action.payload.type;
        state.isOpen = true;
      }
    },
    hideToast: (state) => {
      if (state.isOpen) {
        state.isOpen = false;
        state.message = "";
      }
    },
  },
});

export const { showToast, hideToast } = errorSlice.actions;
export default errorSlice.reducer;
