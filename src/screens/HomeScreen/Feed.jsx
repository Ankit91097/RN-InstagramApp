import { FlatList, ScrollView, StyleSheet } from 'react-native';
import React from 'react';
import { scaleHeight } from '../../utils/responsive';
import Post from '../../components/common/Post';
import { PostData } from '../../constants/string';

const Feed = () => {
  return (
    <FlatList
      data={PostData}
      renderItem={({ item }) => <Post item={item} />}
      keyExtractor={item => item.id}
    />
  );
};

export default Feed;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: scaleHeight(5),
  },
});
