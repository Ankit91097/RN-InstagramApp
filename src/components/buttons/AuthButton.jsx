import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import COLORS from '../../constants/colors';
import TYPOGRAPHY from '../../constants/typography';
import { scaleHeight, scaleModerate } from '../../utils/responsive';

const AuthButton = ({ onPress, title, isLoading = false }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isLoading}
      style={[styles.btn, isLoading && { opacity: 0.6 }]}
    >
      {isLoading ? (
        <ActivityIndicator color={COLORS.secondaryColor} />
      ) : (
        <Text style={styles.btnText}>{title}</Text>
      )}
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
