import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import COLORS from '../../constants/colors';
import AntDesign from '@react-native-vector-icons/ant-design';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import TYPOGRAPHY from '../../constants/typography';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';
import { StackRouteName } from '../../constants/routeName';

const ChatHeader = ({ type, name }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {type === 'Chat' ? (
        <TouchableOpacity>
          <AntDesign
            name="bars"
            color={COLORS.secondaryColor}
            size={scaleModerate(22)}
          />
        </TouchableOpacity>
      ) : type === 'Profile' ? (
        <TouchableOpacity
          onPress={() => navigation.navigate(StackRouteName.CREATE_POST)}
        >
          <Ionicons
            name="add"
            color={COLORS.secondaryColor}
            size={scaleModerate(30)}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons
            name="close"
            color={COLORS.secondaryColor}
            size={scaleModerate(30)}
          />
        </TouchableOpacity>
      )}
      <Text style={styles.heading}>{name}</Text>
      {type === 'Chat' ? (
        <TouchableOpacity>
          <MaterialDesignIcons
            name="square-edit-outline"
            color={COLORS.secondaryColor}
            size={scaleModerate(22)}
          />
        </TouchableOpacity>
      ) : type === 'Profile' ? (
        <TouchableOpacity>
          <AntDesign
            name="menu"
            color={COLORS.secondaryColor}
            size={scaleModerate(22)}
          />
        </TouchableOpacity>
      ) : (
        <View></View>
      )}
    </View>
  );
};

export default ChatHeader;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(15),
    paddingVertical: scaleHeight(10),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: {
    ...TYPOGRAPHY.h5,
    color: COLORS.secondaryColor,
  },
});
