import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import TabNavigation from '../navigations/TabNavigation';
import COLORS from '../constants/colors';

const LayoutScreen = () => {
  return (
    <View style={styles.container}>
      <TabNavigation />
    </View>
  );
};

export default LayoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },
});
