import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { scaleHeight, scaleModerate } from '../../utils/responsive';
import COLORS from '../../constants/colors';
import TYPOGRAPHY from '../../constants/typography';

const AuthButton = ({ onPress, title }) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.btn}>
      <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default AuthButton;

const styles = StyleSheet.create({
  btn: {
    width: '90%',
    paddingVertical: scaleHeight(12),
    backgroundColor: COLORS.tertiary,
    borderRadius: scaleModerate(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    ...TYPOGRAPHY.h6,
    color: COLORS.secondaryColor,
  },
});
