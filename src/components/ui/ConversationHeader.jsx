import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import COLORS from '../../constants/colors';
import PostProfileImage from '../common/PostProfileImage';
import TYPOGRAPHY from '../../constants/typography';

const ConversationHeader = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity>
        <FontAwesome6
          name="arrow-left-long"
          iconStyle="solid"
          color={COLORS.secondaryColor}
          size={scaleModerate(25)}
        />
      </TouchableOpacity>
      <View style={styles.storyContainer}>
        <TouchableOpacity>
          <PostProfileImage profileImage="https://imgs.search.brave.com/gkOf3HUhS1SB2k7uMfHL63ysFmZ2lSXwCpD7fFcSDlc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNC8w/My8yMy8wOS8zOC9z/d2FuLTI5MzE1N182/NDAuanBn" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.textStyle}>Nitesh Patel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ConversationHeader;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(10),
    height: scaleHeight(50),
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    gap: scaleModerate(20),
  },
  storyContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: scaleModerate(8),
    alignItems: 'center',
  },
  textStyle: {
    ...TYPOGRAPHY.h5,
    color: COLORS.secondaryColor,
  },
});
