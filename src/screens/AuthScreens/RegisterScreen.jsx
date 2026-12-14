import {
  Alert,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { scaleHeight, scaleModerate } from '../../utils/responsive';
import InputField from '../../components/common/InputField';
import { moderateScale } from 'react-native-size-matters';
import AuthButton from '../../components/buttons/AuthButton';
import TYPOGRAPHY from '../../constants/typography';
import { useNavigation } from '@react-navigation/native';
import { StackRouteName } from '../../constants/routeName';
import { useDispatch } from 'react-redux';
import { registerUser } from '../../redux/actions/authActions';

const RegisterScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [formData, setformData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const onChangeText = (key, value) => {
    setformData(prev => ({ ...prev, [key]: value }));
  };

  const RegisterHandler = () => {
    if (!formData.name.trim()) {
      Alert.alert('Validation Error', 'Name is Required');
    } else if (!formData.email.trim()) {
      Alert.alert('Validation Error', 'Email is Required');
    } else if (!formData.password) {
      Alert.alert('Validation Error', 'Password is Required');
    } else if (formData.password.length < 6) {
      Alert.alert('Validation Error', 'Password must be at least 6 characters');
    } else {
      dispatch(registerUser(formData));
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeAreaContainer}>
        <StatusBar barStyle="light-content" />
        <View style={styles.contentContainer}>
          <Image
            style={styles.imageStyle}
            source={require('../../assets/images/instagram.png')}
          />
          <InputField
            placeholder="Enter Your Full Name"
            name="name"
            data={formData.name}
            onChangeText={onChangeText}
          />
          <InputField
            placeholder="Enter Your Email"
            name="email"
            data={formData.email}
            onChangeText={onChangeText}
          />
          <InputField
            placeholder="Enter Your Password"
            name="password"
            data={formData.password}
            onChangeText={onChangeText}
          />
          <AuthButton onPress={RegisterHandler} title="Create Account" />
        </View>
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomContainerText}>
            Already Have An Account ?
          </Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              navigation.navigate(`${StackRouteName.LOGIN}`);
            }}
          >
            <Text style={styles.bottomBtnText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },
  safeAreaContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(10),
  },
  imageStyle: {
    height: scaleHeight(70),
    width: '60%',
    tintColor: COLORS.secondaryColor,
    marginBottom: scaleHeight(15),
  },
  bottomContainer: {
    height: '10%',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scaleModerate(10),
  },
  bottomContainerText: {
    ...TYPOGRAPHY.h7,
    color: COLORS.secondaryColor,
  },
  bottomBtnText: {
    ...TYPOGRAPHY.h6,
    color: COLORS.tertiary,
  },
});
