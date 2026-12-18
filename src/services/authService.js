import catchAsyncError from '../helper/catchAsyncError';
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';
import { createUserProfile } from './userService';

export const registerUserService = catchAsyncError(
  async ({ name, email, password }) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    const auth = getAuth();

    const { user } = await createUserWithEmailAndPassword(
      auth,
      trimmedEmail,
      password,
    );

    await updateProfile(user, {
      displayName: trimmedName,
    });

    await user.reload();

    const updatedUser = auth.currentUser;

    await createUserProfile({
      uid: updatedUser?.uid,
      name: updatedUser?.displayName,
      email: updatedUser?.email,
    });

    return {
      uid: updatedUser?.uid,
      name: updatedUser?.displayName,
      email: updatedUser?.email,
    };
  },
);

export const loginUserService = catchAsyncError(async ({ email, password }) => {
  const trimmedEmail = email.trim();

  const auth = getAuth();
  const { user } = await signInWithEmailAndPassword(
    auth,
    trimmedEmail,
    password,
  );

  return {
    uid: user?.uid,
    name: user?.displayName,
    email: user?.email,
  };
});
