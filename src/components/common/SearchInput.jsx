import { StyleSheet, Text, TextInput, View } from 'react-native';
import React from 'react';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import COLORS from '../../constants/colors';

const SearchInput = () => {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <MaterialDesignIcons
          name="account-search"
          color={COLORS.secondaryColor}
          size={scaleModerate(22)}
        />
        <TextInput
          style={styles.textInputStyle}
          placeholder="Search or ask Meta AI"
        />
      </View>
    </View>
  );
};

export default SearchInput;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(15),
    paddingVertical: scaleHeight(5),
  },
  searchContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleModerate(10),
    paddingHorizontal: scaleWidth(15),
    paddingVertical: scaleHeight(3),
    borderRadius: scaleModerate(20),
    backgroundColor: COLORS.tabBackgorundColor,
  },
  textInputStyle: {},
});
