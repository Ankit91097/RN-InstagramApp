import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { scaleHeight, scaleModerate } from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';
import COLORS from '../../constants/colors';

const ProfileActionButton = ({ title, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.btnStyle}>
      <Text style={styles.textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

export default ProfileActionButton;

const styles = StyleSheet.create({
  btnStyle: {
    width: '48%',
    backgroundColor: COLORS.actionButtonColor,
    paddingVertical: scaleHeight(8),
    borderRadius: scaleModerate(8),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    ...TYPOGRAPHY.h6,
    color: COLORS.secondaryColor,
  },
});
