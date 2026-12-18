import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { StackRouteName } from '../constants/routeName';
import LoginScreen from '../screens/AuthScreens/LoginScreen';
import RegisterScreen from '../screens/AuthScreens/RegisterScreen';
import ChatConversationScreen from '../screens/ChatScreens/ChatConversationScreen';
import LayoutScreen from '../screens/LayoutScreen';
import CreatePost from '../screens/PostScreen/CreatePost';
import EditProfile from '../screens/ProfileScreen/EditProfile';
import UploadStory from '../screens/StoryScreen/UploadStory';
import ShowStory from '../screens/StoryScreen/ShowStory';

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
          <Stack.Screen
            options={{ headerShown: false }}
            name={StackRouteName.CREATE_POST}
            component={CreatePost}
          />
          <Stack.Screen
            options={{ headerShown: false }}
            name={StackRouteName.EDIT_PROFILE}
            component={EditProfile}
          />
          <Stack.Screen
            options={{ headerShown: false }}
            name={StackRouteName.UPLOAD_STORY}
            component={UploadStory}
          />
          <Stack.Screen
            options={{ headerShown: false }}
            name={StackRouteName.SHOW_STORY}
            component={ShowStory}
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
