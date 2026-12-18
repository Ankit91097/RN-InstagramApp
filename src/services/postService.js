import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  increment,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from '@react-native-firebase/firestore';
import catchAsyncError from '../helper/catchAsyncError';

const db = getFirestore();

export const createPostService = catchAsyncError(async (postData, uid) => {
  let post = {
    userId: uid,
    imageUrl: postData.image,
    caption: postData.caption,
    location: postData.location,
    likesCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const response = await addDoc(collection(db, 'posts'), post);
  return response;
});

export const getAllPostService = catchAsyncError(async uid => {
  const allPost = await getDocs(collection(db, 'posts'));
  const result = Promise.all(
    allPost.docs.map(async postDoc => {
      const postData = postDoc.data();
      const userRef = doc(collection(db, 'users'), postData.userId);
      const userSnapshot = await getDoc(userRef);
      const userData = userSnapshot.exists() ? userSnapshot.data() : null;

      const likeRef = doc(db, 'posts', postDoc.id, 'likes', uid);
      const likeSnapshot = await getDoc(likeRef);
      return {
        id: postDoc.id,
        ...postData,
        isLiked: likeSnapshot.exists(),
        createdAt: postData.createdAt.toDate().toISOString() || null,
        updatedAt: postData.updatedAt.toDate().toISOString() || null,
        user: userData
          ? {
              uid: userSnapshot.id,
              name: userData.name,
              profileImage: userData.profilePic,
            }
          : null,
      };
    }),
  );
  return result;
});

export const myPostService = catchAsyncError(async uid => {
  const postRef = collection(db, 'posts');

  const postsQuery = query(
    postRef,
    where('userId', '==', uid),
    orderBy('createdAt', 'desc'),
  );

  const postsSnapshot = await getDocs(postsQuery);

  const posts = postsSnapshot.docs.map(postDoc => {
    const data = postDoc.data();

    return {
      id: postDoc.id,
      ...data,
      createdAt: data.createdAt?.toDate()?.toISOString() || null,
      updatedAt: data.updatedAt?.toDate()?.toISOString() || null,
    };
  });

  return posts;
});

export const likePostService = (postId, userId) => {
  try {
    const postRef = doc(db, 'posts', postId);
    const likeRef = doc(db, 'posts', postId, 'likes', userId);

    const result = runTransaction(db, async transaction => {
      const likeSnapshot = await transaction.get(likeRef);
      if (likeSnapshot.exists()) {
        return false;
      }

      transaction.set(likeRef, {
        userId: userId,
        createdAt: serverTimestamp(),
      });

      transaction.update(postRef, {
        likesCount: increment(1),
      });
      return true;
    });

    return result;
  } catch (error) {
    console.log('err', error);
  }
};

export const unlikePostService = (postId, userId) => {
  try {
    const postRef = doc(db, 'posts', postId);
    const likeRef = doc(db, 'posts', postId, 'likes', userId);

    const result = runTransaction(db, async transaction => {
      const likeSnapshot = await transaction.get(likeRef);

      if (likeSnapshot.exists) {
        return false;
      }

      transaction.delete(likeRef);

      transaction.update(postRef, {
        likesCount: increment(-1),
      });

      return true;
    });

    return result;
  } catch (error) {
    console.log('err', error);
  }
};
