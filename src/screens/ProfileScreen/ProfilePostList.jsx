import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import COLORS from '../../constants/colors';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import MediaGrid from '../../components/ui/MediaGrid';

const ProfilePostList = () => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <MaterialDesignIcons
          name="view-grid"
          color={COLORS.secondaryColor}
          size={scaleModerate(30)}
        />
        <View style={styles.iconUnderline}></View>
      </View>
      <MediaGrid />
    </View>
  );
};

export default ProfilePostList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  iconContainer: {
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(10),
    display: 'flex',
    alignItems: 'center',
  },
  iconUnderline: {
    height: scaleHeight(2),
    width: scaleWidth(35),
    backgroundColor: COLORS.secondaryColor,
  },
});
