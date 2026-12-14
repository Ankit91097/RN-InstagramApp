import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import PostProfileImage from './PostProfileImage';
import TYPOGRAPHY from '../../constants/typography';
import COLORS from '../../constants/colors';
import { useNavigation } from '@react-navigation/native';
import { StackRouteName } from '../../constants/routeName';

const ChatCard = ({ item }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate(StackRouteName.CHAT_CONVERSATION_SCREEN)
      }
      style={styles.container}
    >
      <View style={styles.storyContainer}>
        <PostProfileImage profileImage={item.profileImage} />
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.senderName}>{item.name}</Text>
        <Text style={styles.messageCount}>
          {item.messageCount > 4 ? '4+' : item.messageCount} messages
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ChatCard;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(12),
    paddingVertical: scaleHeight(10),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.tabBackgorundColor,
    borderRadius: scaleModerate(12),

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 4,

    elevation: 2,

    marginHorizontal: scaleWidth(10),
    marginVertical: scaleHeight(4),
  },

  storyContainer: {
    height: scaleHeight(30),
    width: scaleWidth(40),
    alignItems: 'center',
    justifyContent: 'center',
  },

  contentContainer: {
    flex: 1,
    paddingHorizontal: scaleWidth(10),
  },

  senderName: {
    ...TYPOGRAPHY.h6,
    color: COLORS.secondaryColor,
  },

  messageCount: {
    ...TYPOGRAPHY.h7,
    color: COLORS.secondaryColor,
    opacity: 0.65,
  },
});
