import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LayoutScreen from '../screens/LayoutScreen';
import RegisterScreen from '../screens/AuthScreens/RegisterScreen';
import LoginScreen from '../screens/AuthScreens/LoginScreen';
import ChatConversationScreen from '../screens/ChatScreens/ChatConversationScreen';
import { StackRouteName } from '../constants/routeName';
import { useSelector } from 'react-redux';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  const { isAuthenticated } = useSelector(state => state.auth);

  return (
    <Stack.Navigator>
      {isAuthenticated ? (
        <>
          <Stack.Screen
            options={{ headerShown: false }}
            name={StackRouteName.MAIN_LAYOUT_SCREEN}
            component={LayoutScreen}
          />
          <Stack.Screen
            options={{ headerShown: false }}
            name={StackRouteName.CHAT_CONVERSATION_SCREEN}
            component={ChatConversationScreen}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            options={{ headerShown: false }}
            name={StackRouteName.LOGIN}
            component={LoginScreen}
          />
          <Stack.Screen
            options={{ headerShown: false }}
            name={StackRouteName.REGISTER}
            component={RegisterScreen}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default StackNavigation;

const styles = StyleSheet.create({});
