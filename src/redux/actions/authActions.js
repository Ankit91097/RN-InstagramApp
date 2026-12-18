import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  loginUserService,
  registerUserService,
} from '../../services/authService';
import {
  collection,
  doc,
  getDoc,
  getFirestore,
} from '@react-native-firebase/firestore';

const db = getFirestore();

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await registerUserService(userData);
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

export const userProfile = createAsyncThunk('auth/profile', async uid => {
  if (!uid) {
    return null;
  }

  const userRef = doc(collection(db, 'users'), uid);

  const userSnapshot = await getDoc(userRef);

  if (!userSnapshot.exists()) {
    return null;
  }

  const data = userSnapshot.data();

  return {
    ...data,
    uid: userSnapshot.id,
    createdAt: data.createdAt?.toDate
      ? data.createdAt.toDate().toISOString()
      : null,
    updatedAt: data.updatedAt?.toDate
      ? data.updatedAt.toDate().toISOString()
      : null,
  };
});
