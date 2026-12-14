import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { scaleHeight, scaleWidth } from '../../utils/responsive';
import MyStory from '../../components/ui/MyStory';
import TYPOGRAPHY from '../../constants/typography';
import COLORS from '../../constants/colors';

const FollowSection = () => {
  return (
    <View style={styles.container}>
      <View style={styles.storyContainer}>
        <MyStory title="B H O P A L 🚩" />
        <View style={styles.followContainer}>
          <Text style={styles.textName}>Ankit Niranjan</Text>
          <View style={styles.followCountContainer}>
            <View style={styles.postCountContainer}>
              <Text style={styles.postCount}>3</Text>
              <Text style={styles.postName}>Post</Text>
            </View>
            <View>
              <Text style={styles.postCount}>300</Text>
              <Text style={styles.postName}>Followers</Text>
            </View>
            <View>
              <Text style={styles.postCount}>100</Text>
              <Text style={styles.postName}>Following</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FollowSection;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(10),
  },
  storyContainer: {
    height: scaleHeight(110),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  followContainer: {
    width: '70%',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  textName: {
    ...TYPOGRAPHY.h6,
    color: COLORS.secondaryColor,
  },
  followCountContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  postCountContainer: {},
  postCount: {
    ...TYPOGRAPHY.h6,
    color: COLORS.secondaryColor,
  },
  postName: {
    ...TYPOGRAPHY.h7,
    color: COLORS.secondaryColor,
  },
});
