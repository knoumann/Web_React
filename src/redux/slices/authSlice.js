import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  isLoading: false,
  token: null,
  userData: {}
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signIn: (state, action) => {
      state.isAuthenticated = true;
      state.isLoading = false;
      state.token = action.payload;
    },
    signedOut: (state) => {
      state.isAuthenticated = false;
      state.isLoading = false;
      state.token = null;
      state.userData = null;
    },
    userData: (state,action) => {
      state.userData = action.payload;
    }
  },
});

// Action creators are generated for each case reducer function
export const { signIn, signedOut,userData } = authSlice.actions;

export default authSlice.reducer;
