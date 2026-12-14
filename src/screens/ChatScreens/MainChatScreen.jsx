import { StatusBar, StyleSheet, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import ChatHeader from '../../components/ui/ChatHeader';
import SearchInput from '../../components/common/SearchInput';
import ChatList from './ChatList';

const MainChatScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaContainer}>
        <ChatHeader type="Chat" />
        <SearchInput />
        <ChatList />
      </SafeAreaView>
    </View>
  );
};

export default MainChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreaContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },
});
