import { Image, StyleSheet, View } from 'react-native';
import React from 'react';
import { scaleModerate } from '../../utils/responsive';

const PostProfileImage = ({ profileImage }) => {
  return (
    <View style={styles.myStoryProfile}>
      <View style={styles.myProfileImageContainer}>
        {profileImage ? (
          <Image
            style={styles.myProfileImage}
            source={{
              uri: profileImage,
            }}
          />
        ) : null}
      </View>
    </View>
  );
};

export default PostProfileImage;

const styles = StyleSheet.create({
  myStoryProfile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  myProfileImageContainer: {
    height: scaleModerate(38),
    width: scaleModerate(38),
    borderRadius: scaleModerate(38) / 2,
    overflow: 'hidden',
  },
  myProfileImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },
});
