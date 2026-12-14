import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import Ionicons from '@react-native-vector-icons/ionicons';
import COLORS from '../../constants/colors';
import FontAwesome from '@react-native-vector-icons/fontawesome';

const ChatInput = () => {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Ionicons
          name="add"
          color={COLORS.secondaryColor}
          size={scaleModerate(25)}
        />
        <TextInput style={styles.inputStyle} placeholder="Message...." />
      </View>
      <TouchableOpacity style={styles.sendContainer}>
        <FontAwesome
          name="send"
          color={COLORS.secondaryColor}
          size={scaleModerate(20)}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ChatInput;

const styles = StyleSheet.create({
  container: {
    height: '10%',
    paddingHorizontal: scaleWidth(20),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: scaleModerate(5),
  },
  inputContainer: {
    width: '85%',
    borderWidth: scaleModerate(2),
    borderRadius: scaleModerate(10),
    paddingHorizontal: scaleWidth(10),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleModerate(5),
    backgroundColor: COLORS.actionButtonColor,
  },
  inputStyle: {
    paddingVertical: scaleModerate(15),
    fontSize: scaleModerate(14),
  },
  sendContainer: {
    paddingHorizontal: scaleWidth(12),
    paddingVertical: scaleHeight(10),
    borderRadius: scaleModerate(50),
    backgroundColor: COLORS.tertiary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
