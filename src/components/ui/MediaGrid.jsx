import React from 'react';
import {
  FlatList,
  StyleSheet,
  useWindowDimensions
} from 'react-native';
import { scaleModerate } from '../../utils/responsive';
import MediaPost from '../common/MediaPost';

const MediaGrid = ({ myPosts }) => {
  const { height, width } = useWindowDimensions();
  const numsColumn = width > 500 ? 4 : 3;
  const spacing = scaleModerate(2);
  const imageSize = (width - spacing * (numsColumn - 1)) / numsColumn;
  return (
    <FlatList
      data={myPosts}
      renderItem={({ item }) => (
        <MediaPost
          imagePost={item.imageUrl}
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
});
