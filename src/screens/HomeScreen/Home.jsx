import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import HomeNavbar from '../../components/ui/HomeNavbar';
import COLORS from '../../constants/colors';
import { getAllPost } from '../../redux/actions/postActions';
import Feed from './Feed';
import Story from './Story';

const HomeScreen = () => {
  const { profilePic, uid } = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllPost(uid));
  }, [dispatch, uid]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaContainer}>
        <HomeNavbar />
        <Story profilePic={profilePic} />
        <Feed />
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreaContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },
});
