import {
  addDoc,
  collection,
  getDocs,
  getFirestore,
  query,
  serverTimestamp,
  Timestamp,
  where,
} from '@react-native-firebase/firestore';

const db = getFirestore();

export const uploadStoryService = async (storyData, uid) => {
  try {
    const expiresAt = Timestamp.fromDate(
      new Date(Date.now() + 24 * 60 * 60 * 1000),
    );
    const dataStory = {
      userId: uid,
      caption: storyData.caption,
      mediaUrl: storyData.image,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      expiresAt: expiresAt,
    };

    const response = await addDoc(collection(db, 'story'), dataStory);

    return {
      id: response.id,
      ...dataStory,
    };
  } catch (error) {
    console.log('err', error);
  }
};

export const getMyStoryService = async uid => {
  try {
    const storyData = await getDocs(
      query(collection(db, 'story'), where('userId', '==', uid)),
    );
    const stories = storyData.docs.reduce((acc, doc) => {
      const data = doc.data();
      if (data.expiresAt?.toDate() >= Date.now()) {
        acc.push({
          id: doc.id,
          ...data,
        });
      }
      return acc;
    }, []);

    return stories;
  } catch (error) {
    console.log('err', error);
  }
};
