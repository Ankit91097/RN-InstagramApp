import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import React from 'react';
import { mediaPost } from '../../constants/string';
import MediaPost from '../common/MediaPost';
import { scaleModerate } from '../../utils/responsive';

const MediaGrid = () => {
  const { height, width } = useWindowDimensions();
  const numsColumn = width > 500 ? 4 : 3;
  const spacing = scaleModerate(2);
  const imageSize = (width - spacing * (numsColumn - 1)) / numsColumn;
  return (
    <FlatList
      data={mediaPost}
      renderItem={({ item }) => (
        <MediaPost
          imagePost={item.postImage}
          imageSize={imageSize}
          spacing={spacing}
        />
      )}
      keyExtractor={item => item.id}
      numColumns={numsColumn}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default MediaGrid;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
  },
});
