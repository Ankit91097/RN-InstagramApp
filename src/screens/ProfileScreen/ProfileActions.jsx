import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import ProfileActionButton from '../../components/buttons/ProfileActionButton';
import { useNavigation } from '@react-navigation/native';
import { StackRouteName } from '../../constants/routeName';

const ProfileActions = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <ProfileActionButton
        title="Edit Profile"
        onPress={() => navigation.navigate(StackRouteName.EDIT_PROFILE)}
      />
      <ProfileActionButton title="Share Profile" />
    </View>
  );
};

export default ProfileActions;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(15),
    paddingVertical: scaleHeight(5),
    display: 'flex',
    flexDirection: 'row',
    gap: scaleModerate(10),
  },
});
