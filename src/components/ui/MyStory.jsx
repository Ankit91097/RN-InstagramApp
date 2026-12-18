import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { moderateScale } from 'react-native-size-matters';
import COLORS from '../../constants/colors';
import { scaleModerate } from '../../utils/responsive';
import Ionicons from '@react-native-vector-icons/ionicons';
import TYPOGRAPHY from '../../constants/typography';
import { useNavigation } from '@react-navigation/native';
import { StackRouteName } from '../../constants/routeName';
import { useSelector } from 'react-redux';
import { getMyStoryService } from '../../services/storyService';

const MyStory = ({ title, profilePic }) => {
  const { uid } = useSelector(state => state.auth.user);
  const [myStoryData, setMyStoryData] = useState([]);
  const navigation = useNavigation();
  useEffect(() => {
    const getStory = async () => {
      try {
        const response = await getMyStoryService(uid);
        setMyStoryData(response);
      } catch (error) {
        console.log('error', error);
      }
    };
    getStory();
  }, [uid]);

  return (
    <TouchableOpacity
      style={styles.myStoryProfile}
      onPress={() =>
        myStoryData.length > 0
          ? navigation.navigate(StackRouteName.SHOW_STORY, {
              stories: myStoryData,
            })
          : navigation.navigate(StackRouteName.UPLOAD_STORY)
      }
    >
      <View
        style={[
          styles.myProfileImageContainer,
          {
            borderColor: myStoryData.length > 0 ? 'red' : 'transparent',
            borderWidth:
              myStoryData.length > 0 ? scaleModerate(4) : scaleModerate(0),
          },
        ]}
      >
        {profilePic ? (
          <Image
            style={styles.myProfileImage}
            source={{
              uri: profilePic,
            }}
          />
        ) : null}
      </View>
      <TouchableOpacity
        style={styles.addStoryButton}
        onPress={() => navigation.navigate(StackRouteName.UPLOAD_STORY)}
      >
        <Ionicons
          name="add"
          size={moderateScale(15)}
          color={COLORS.secondaryColor}
        />
      </TouchableOpacity>
      <Text style={styles.storyText}>{title}</Text>
    </TouchableOpacity>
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
