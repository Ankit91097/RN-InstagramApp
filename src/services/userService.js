import catchAsyncError from '../helper/catchAsyncError';
import {
  collection,
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
} from '@react-native-firebase/firestore';

const db = getFirestore();

export const createUserProfile = catchAsyncError(
  async ({ uid, name, email }) => {
    const userRef = doc(collection(db, 'users'), uid);

    const userSnapshot = await getDoc(userRef);

    if (userSnapshot.exists()) {
      return userSnapshot.data();
    }

    const userData = {
      uid,
      email: email.trim().toLowerCase(),
      name: name.trim(),
      profilePic: null,
      bio: '',
      followersCount: 0,
      followingCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(userRef, userData);

    return userData;
  },
);

// export const userProfile = catchAsyncError(async id => {
//   const userRef = doc(collection(db, 'users'), id);

//   const userSnapshot = await getDoc(userRef);

//   if (!userSnapshot.exists()) {
//     return null;
//   }

//   return userSnapshot.data();
// });

export const updateUserProfile = catchAsyncError(async (profileData, uid) => {
  const userProfile = {
    name: profileData.name,
    bio: profileData.bio,
    profilePic: profileData.profilePic,
  };

  const result = await updateDoc(
    doc(collection(db, 'users'), uid),
    userProfile,
  );
  return result;
});
