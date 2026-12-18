import { StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import COLORS from '../../constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChatHeader from '../../components/ui/ChatHeader';
import FollowSection from './FollowSection';
import ProfileActions from './ProfileActions';
import ProfilePostList from './ProfilePostList';
import { useSelector } from 'react-redux';
import { myPostService } from '../../services/postService';

const ProfileScreen = () => {
  const user = useSelector(state => state.auth.user);
  const [myPosts, setMyPosts] = useState([]);
  const name = user?.name || '';
  const uid = user?.uid;

  useEffect(() => {
    const getMyPost = async () => {
      try {
        const response = await myPostService(uid);
        setMyPosts(response);
      } catch (error) {
        console.log('err', error);
      }
    };

    getMyPost();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaContainer}>
        <ChatHeader type="Profile" name={name} />
        <FollowSection profileData={user} postCount={myPosts.length} />
        <ProfileActions />
        <ProfilePostList myPosts={myPosts} />
      </SafeAreaView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreaContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },
});
