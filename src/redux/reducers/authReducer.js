import { createSlice } from '@reduxjs/toolkit';
import { loginUser, registerUser, userProfile } from '../actions/authActions';

const initialState = {
  user: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'Auth',
  initialState,
  reducers: {
    setAuthUser: (state, actions) => {
      state.isAuthenticated = !!actions.payload;
      state.user = actions.payload;
      state.isLoading = false;
    },
    logout: state => {
      state.isAuthenticated = false;
      state.user = null;
    },
    clearError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(registerUser.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, actions) => {
        state.isLoading = false;
        state.user = actions.payload;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, actions) => {
        state.isLoading = false;
        state.error = actions.payload;
      });

    builder
      .addCase(loginUser.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, actions) => {
        state.isLoading = false;
        state.user = actions.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, actions) => {
        state.isLoading = false;
        state.error = actions.payload;
      });

    builder
      .addCase(userProfile.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(userProfile.fulfilled, (state, actions) => {
        state.isLoading = false;
        if (actions.payload) {
          state.user = actions.payload;
        }
        state.error = null;
      })
      .addCase(userProfile.rejected, (state, actions) => {
        state.isLoading = false;
        state.error = actions.payload;
      });
  },
});

export const { setAuthUser, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
