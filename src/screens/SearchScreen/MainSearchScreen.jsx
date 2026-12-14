import { StatusBar, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import SearchInput from '../../components/common/SearchInput';
import MediaGrid from '../../components/ui/MediaGrid';

const MainSearchScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaContainer}>
        <SearchInput />
        <MediaGrid />
      </SafeAreaView>
    </View>
  );
};

export default MainSearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreaContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },
});
