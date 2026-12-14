import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen/Home';
import MainProfileScreen from '../screens/ProfileScreen/MainProfileScreen';
import MainSearchScreen from '../screens/SearchScreen/MainSearchScreen';
import Octicons from '@react-native-vector-icons/octicons';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import Ionicons from '@react-native-vector-icons/ionicons';
import { TabRouteName } from '../constants/routeName';
import COLORS from '../constants/colors';
import MainChatScreen from '../screens/ChatScreens/MainChatScreen';

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

        tabBarStyle: {
          marginHorizontal: 15,
          marginBottom: 15,
          borderRadius: 20,
          elevation: 5,
          backgroundColor: 'white',
          borderTopWidth: 0,
          paddingVertical: 0,
          paddingTop: 12,
          backgroundColor: COLORS.tabBackgorundColor,
        },

        tabBarItemStyle: {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        },

        tabBarIconStyle: {
          marginTop: 0,
        },
      }}
    >
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Octicons
                name="home-fill"
                color={COLORS.secondaryColor}
                size={30}
              />
            ) : (
              <Octicons name="home" color={COLORS.secondaryColor} size={30} />
            ),
        }}
        name={TabRouteName.HOME}
        component={HomeScreen}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) =>
            focused ? (
              <FontAwesome
                name="send"
                color={COLORS.secondaryColor}
                size={30}
              />
            ) : (
              <FontAwesome
                name="send-o"
                color={COLORS.secondaryColor}
                size={30}
              />
            ),
        }}
        name={TabRouteName.CHAT}
        component={MainChatScreen}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Ionicons name="search" color={COLORS.secondaryColor} size={30} />
            ) : (
              <Ionicons
                name="search-outline"
                color={COLORS.secondaryColor}
                size={30}
              />
            ),
        }}
        name={TabRouteName.SEARCH}
        component={MainSearchScreen}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Ionicons name="person" color={COLORS.secondaryColor} size={30} />
            ) : (
              <Ionicons
                name="person-outline"
                color={COLORS.secondaryColor}
                size={30}
              />
            ),
        }}
        name={TabRouteName.PROFILE}
        component={MainProfileScreen}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;

const styles = StyleSheet.create({});
