import { StatusBar, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import COLORS from '../../constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChatHeader from '../../components/ui/ChatHeader';
import FollowSection from './FollowSection';
import ProfileActions from './ProfileActions';
import ProfilePostList from './ProfilePostList';

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaContainer}>
        <ChatHeader type="Profile" />
        <FollowSection />
        <ProfileActions />
        <ProfilePostList />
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
