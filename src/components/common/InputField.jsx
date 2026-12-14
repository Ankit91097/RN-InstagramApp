import { StyleSheet, Text, TextInput, View } from 'react-native';
import React from 'react';
import COLORS from '../../constants/colors';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';

const InputField = ({ placeholder, name, data, onChangeText }) => {
  return (
    <TextInput
      style={styles.inputStyle}
      placeholder={placeholder}
      backgroundColor={COLORS.tabBackgorundColor}
      value={data}
      onChangeText={text => onChangeText(name, text)}
    />
  );
};

export default InputField;

const styles = StyleSheet.create({
  inputStyle: {
    width: '90%',
    paddingHorizontal: scaleWidth(15),
    paddingVertical: scaleHeight(12),
    backgroundColor: COLORS.tabBackgorundColor,
    borderRadius: scaleModerate(10),
    color: COLORS.secondaryColor,
  },
});
