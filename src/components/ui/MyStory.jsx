import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { moderateScale } from 'react-native-size-matters';
import COLORS from '../../constants/colors';
import { scaleModerate } from '../../utils/responsive';
import Ionicons from '@react-native-vector-icons/ionicons';
import TYPOGRAPHY from '../../constants/typography';

const MyStory = ({ title }) => {
  return (
    <View style={styles.myStoryProfile}>
      <View style={styles.myProfileImageContainer}>
        <Image
          style={styles.myProfileImage}
          source={{
            uri: 'https://imgs.search.brave.com/UXQ6qts0HxL2uMP2zchKfaT7kMsw85dZKK1-5JiWRF8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS12/ZWN0b3IvZGVmYXVs/dC1hdmF0YXItcHJv/ZmlsZS1pY29uLXNv/Y2lhbC02MDBudy0y/NDA5MTg3MDI5Lmpw/Zw',
          }}
        />
      </View>
      <TouchableOpacity style={styles.addStoryButton}>
        <Ionicons
          name="add"
          size={moderateScale(15)}
          color={COLORS.secondaryColor}
        />
      </TouchableOpacity>
      <Text style={styles.storyText}>{title}</Text>
    </View>
  );
};

export default MyStory;

const styles = StyleSheet.create({
  myStoryProfile: {
    height: '70%',
    width: '27%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    gap: moderateScale(5),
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
  addStoryButton: {
    padding: scaleModerate(2),
    backgroundColor: COLORS.tertiary,
    borderRadius: '50%',
    position: 'absolute',
    bottom: '18%',
    right: '8%',
  },
  storyText: {
    ...TYPOGRAPHY.h7,
    color: COLORS.secondaryColor,
  },
});
