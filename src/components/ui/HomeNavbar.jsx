import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import COLORS from '../../constants/colors';
import { scaleModerate, scaleWidth } from '../../utils/responsive';
import { useNavigation } from '@react-navigation/native';
import { StackRouteName } from '../../constants/routeName';

const HomeNavbar = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.navigate(StackRouteName.CREATE_POST)}
      >
        <Ionicons
          name="add"
          color={COLORS.secondaryColor}
          size={scaleModerate(25)}
        />
      </TouchableOpacity>
      <View style={styles.imageContainer}>
        <Image
          style={styles.imageStyle}
          source={require('../../assets/images/instagram.png')}
        />
      </View>
      <TouchableOpacity activeOpacity={0.8}>
        <Ionicons
          name="heart-outline"
          color={COLORS.secondaryColor}
          size={scaleModerate(25)}
        />
      </TouchableOpacity>
    </View>
  );
};

export default HomeNavbar;

const styles = StyleSheet.create({
  container: {
    height: '10%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(10),
  },
  imageContainer: {
    width: '40%',
    height: '70%',
  },
  imageStyle: {
    width: '100%',
    height: '100%',
    tintColor: 'white',
  },
});
