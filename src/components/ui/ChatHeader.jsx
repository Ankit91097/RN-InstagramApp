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
import { useSelector } from 'react-redux';
import Ionicons from '@react-native-vector-icons/ionicons';

const ChatHeader = ({ type }) => {
  const { name } = useSelector(state => state.auth.user);
  const { height, width } = Dimensions.get('window');
  console.log('height', height, width);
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
      ) : (
        <TouchableOpacity>
          <Ionicons
            name="add"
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
      ) : (
        <TouchableOpacity>
          <AntDesign
            name="menu"
            color={COLORS.secondaryColor}
            size={scaleModerate(22)}
          />
        </TouchableOpacity>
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
