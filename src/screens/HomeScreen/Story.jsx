import { StyleSheet, View } from 'react-native';
import React from 'react';
import { scaleWidth } from '../../utils/responsive';
import MyStory from '../../components/ui/MyStory';
import OtherStory from '../../components/common/OtherStory';

const Story = ({ profilePic }) => {
  return (
    <View style={styles.container}>
      <MyStory title="Your Story" profilePic={profilePic} />
      <View style={styles.storyContainer}>
        <OtherStory title="Ankit" />
        <OtherStory title="Nitesh" />
      </View>
    </View>
  );
};

export default Story;

const styles = StyleSheet.create({
  container: {
    height: '20%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(10),
  },

  storyContainer: {
    width: '100%',
    height: '90%',
    paddingHorizontal: scaleWidth(10),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
});
