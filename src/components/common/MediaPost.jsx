import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const MediaPost = ({ imagePost, imageSize, spacing }) => {
  return (
    <Image
      style={{
        width: imageSize,
        height: imageSize,
        marginRight: spacing,
        marginBottom: spacing,
      }}
      source={{ uri: `${imagePost}` }}
    />
  );
};

export default MediaPost;

const styles = StyleSheet.create({});
