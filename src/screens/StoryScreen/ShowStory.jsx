import React, { useState } from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

import COLORS from '../../constants/colors';
import TYPOGRAPHY from '../../constants/typography';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';

const ShowStory = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const stories = route.params?.stories ?? [];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextStory = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      navigation.goBack();
    }
  };

  const handlePreviousStory = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  if (stories.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.captionUserName}>No stories available</Text>
      </SafeAreaView>
    );
  }

  const currentStory = stories[currentIndex];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.imageContainer}>
          <Image
            style={styles.imageStyle}
            source={{ uri: currentStory.mediaUrl }}
            resizeMode="cover"
          />

          <View style={styles.tapContainer}>
            <TouchableOpacity
              style={styles.tapArea}
              activeOpacity={1}
              onPress={handlePreviousStory}
            />

            <TouchableOpacity
              style={styles.tapArea}
              activeOpacity={1}
              onPress={handleNextStory}
            />
          </View>
        </View>

        <View style={styles.captionContainer}>
          <Text style={styles.captionUserName}>
            {currentStory.userName || 'User'}
          </Text>

          <Text style={styles.captionName}>{currentStory.caption}</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ShowStory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },

  safeAreaContainer: {
    flex: 1,
  },

  imageContainer: {
    height: '90%',
    position: 'relative',
  },

  imageStyle: {
    height: '100%',
    width: '100%',
  },

  tapContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
  },

  tapArea: {
    flex: 1,
  },

  captionContainer: {
    flex: 1,
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(10),
    gap: scaleModerate(5),
    flexDirection: 'row',
  },

  captionUserName: {
    ...TYPOGRAPHY.h7,
    color: COLORS.secondaryColor,
  },

  captionName: {
    ...TYPOGRAPHY.paragraph,
    color: COLORS.secondaryColor,
  },
});
