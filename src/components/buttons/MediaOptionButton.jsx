import FontAwesome from '@react-native-vector-icons/fontawesome';
import Ionicons from '@react-native-vector-icons/ionicons';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import COLORS from '../../constants/colors';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';

const MediaOptionButton = ({ name, onPress }) => {
  return name === 'Camera' ? (
    <TouchableOpacity style={styles.btnStyle} onPress={onPress}>
      <FontAwesome
        name="camera"
        size={scaleModerate(25)}
        color={COLORS.secondaryColor}
      />
    </TouchableOpacity>
  ) : (
    <TouchableOpacity style={styles.btnStyle} onPress={onPress}>
      <Ionicons
        name="image-sharp"
        size={scaleModerate(25)}
        color={COLORS.secondaryColor}
      />
    </TouchableOpacity>
  );
};

export default MediaOptionButton;

const styles = StyleSheet.create({
  btnStyle: {
    backgroundColor: COLORS.tertiary,
    height: scaleHeight(50),
    width: scaleWidth(60),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
  },
});
