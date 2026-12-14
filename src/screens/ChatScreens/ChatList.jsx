import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import ChatCard from '../../components/common/ChatCard';
import { StoryData } from '../../constants/string';

const ChatList = () => {
  return (
    <FlatList
      data={StoryData}
      renderItem={({ item }) => <ChatCard item={item} />}
    />
  );
};

export default ChatList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'blue'
  },
});
