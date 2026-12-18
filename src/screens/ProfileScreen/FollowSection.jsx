import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { scaleHeight, scaleWidth } from '../../utils/responsive';
import MyStory from '../../components/ui/MyStory';
import TYPOGRAPHY from '../../constants/typography';
import COLORS from '../../constants/colors';

const FollowSection = ({ profileData, postCount }) => {
  return (
    <View style={styles.container}>
      <View style={styles.storyContainer}>
        <MyStory
          title={profileData?.bio || ''}
          profilePic={profileData?.profilePic || ''}
        />

        <View style={styles.followContainer}>
          <Text style={styles.textName}>{profileData?.name}</Text>

          <View style={styles.followCountContainer}>
            <View>
              <Text style={styles.postCount}>{postCount}</Text>
              <Text style={styles.postName}>Posts</Text>
            </View>

            <View>
              <Text style={styles.postCount}>
                {profileData?.followersCount ?? 0}
              </Text>
              <Text style={styles.postName}>Followers</Text>
            </View>

            <View>
              <Text style={styles.postCount}>
                {profileData?.followingCount ?? 0}
              </Text>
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
