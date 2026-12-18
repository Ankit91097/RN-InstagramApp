import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import COLORS from '../constants/colors';
import TabNavigation from '../navigations/TabNavigation';
import { userProfile } from '../redux/actions/authActions';

const LayoutScreen = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const uid = user?.uid;
  useEffect(() => {
    if (!uid) {
      return;
    }

    dispatch(userProfile(uid));
  }, [dispatch, uid]);
  return (
    <View style={styles.container}>
      <TabNavigation />
    </View>
  );
};

export default LayoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },
});
