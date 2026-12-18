import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import Post from '../../components/common/Post';
import { scaleHeight } from '../../utils/responsive';

const Feed = () => {
  const post = useSelector(state => state.post.posts);
  return (
    <FlatList
      data={post}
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
