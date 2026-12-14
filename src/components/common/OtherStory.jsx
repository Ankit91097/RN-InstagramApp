import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import COLORS from '../../constants/colors';
import { scaleModerate } from '../../utils/responsive';

import TYPOGRAPHY from '../../constants/typography';

const MyStory = ({ title }) => {
  return (
    <View style={styles.myStoryProfile}>
      <View style={styles.myProfileImageContainer}>
        <Image
          style={styles.myProfileImage}
          source={{
            uri: 'https://imgs.search.brave.com/4JcZybG57J2T8luEnNdIvze4CGwejUaiC9oF4kuBGnU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE1/MjIwNzU0Njk3NTEt/M2E2Njk0ZmIyZjYx/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZhdXRv/PWZvcm1hdCZmaXQ9/Y3JvcCZpeGxpYj1y/Yi00LjEuMCZpeGlk/PU5Id3hNakEzZkRB/PQ',
          }}
        />
      </View>
      <Text style={styles.storyText}>{title}</Text>
    </View>
  );
};

export default MyStory;

const styles = StyleSheet.create({
  myStoryProfile: {
    height: '75%',
    width: '28%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scaleModerate(5),
  },
  myProfileImageContainer: {
    height: '90%',
    width: '90%',
    borderRadius: '50%',
    overflow: 'hidden',
    borderWidth: scaleModerate(4),
    borderColor: 'red',
  },
  myProfileImage: {
    height: '100%',
    width: '100%',
    objectFit: 'cover',
  },
  storyText: {
    ...TYPOGRAPHY.h7,
    color: COLORS.secondaryColor,
  },
});
