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
import { loginUser } from '../../redux/actions/authActions';

const LoginScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [formData, setformData] = useState({
    email: '',
    password: '',
  });

  const onChangeText = (key, value) => {
    setformData(prev => ({ ...prev, [key]: value }));
  };

  const LoginHandler = () => {
    if (!formData.email.trim()) {
      Alert.alert('Validation Error', 'Email is required');
    } else if (!formData.password.trim()) {
      Alert.alert('Validation Error', 'Password is required');
    } else if (formData.password.length < 6) {
      Alert.alert('Validation Error', 'Password must be atleast 6 digit');
    } else {
      dispatch(loginUser(formData));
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
          <AuthButton onPress={LoginHandler} title="Login Account" />
        </View>
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomContainerText}>
            Don't Have An Account ?
          </Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate(`${StackRouteName.REGISTER}`)}
          >
            <Text style={styles.bottomBtnText}>Create Account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default LoginScreen;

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
