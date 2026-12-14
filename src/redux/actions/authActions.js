import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  loginUserService,
  registerUserService,
} from '../../services/authService';

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await registerUserService(userData);
      console.log('Response', response);
      return response;
    } catch (error) {
      console.log('error', error);
      return rejectWithValue(error?.message || 'Registration failed.');
    }
  },
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await loginUserService(userData);
      return response;
    } catch (error) {
      console.log('err', error);
      return rejectWithValue(error.message);
    }
  },
);
