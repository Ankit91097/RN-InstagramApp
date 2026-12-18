import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import StackNavigation from './StackNavigation';
import { NavigationContainer } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { logout, setAuthUser } from '../redux/reducers/authReducer';

const AppNavigation = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getAuth(), user => {
      if (user) {
        dispatch(
          setAuthUser({
            uid: user.uid,
            email: user.email,
            name: user.displayName,
          }),
        );
      } else {
        dispatch(logout());
      }
    });

    return unsubscribe;
  }, [dispatch]);
  return (
    <NavigationContainer>
      <StackNavigation />
    </NavigationContainer>
  );
};

export default AppNavigation;

const styles = StyleSheet.create({});
