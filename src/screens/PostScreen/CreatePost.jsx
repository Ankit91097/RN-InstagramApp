import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { useCallback, useRef, useState } from 'react';
import {
  Alert,
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ImgPostButton from '../../components/buttons/ImgPostButton';
import MediaOptionButton from '../../components/buttons/MediaOptionButton';
import InputField from '../../components/common/InputField';
import ChatHeader from '../../components/ui/ChatHeader';
import COLORS from '../../constants/colors';
import TYPOGRAPHY from '../../constants/typography';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import ImagePicker from 'react-native-image-crop-picker';
import AuthButton from '../../components/buttons/AuthButton';
import catchAsyncError from '../../helper/catchAsyncError';
import { uploadImageToCloundinary } from '../../services/cloudinaryService';
import { createPostService } from '../../services/postService';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { StackRouteName, TabRouteName } from '../../constants/routeName';

const CreatePost = () => {
  const navigation = useNavigation();
  const { uid } = useSelector(state => state.auth.user || {});
  const [postData, setPostData] = useState({
    caption: '',
    location: '',
    image: null,
  });

  const [isLoading, setisLoading] = useState(false);

  const bottomSheetModalRef = useRef(null);

  const openImagePickerSheet = useCallback(() => {
    Keyboard.dismiss();
    bottomSheetModalRef.current?.present();
  }, []);

  const closeImagePickerSheet = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  const handleGallery = async () => {
    try {
      closeImagePickerSheet();

      const response = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      });

      setPostData(prev => ({ ...prev, image: response }));
    } catch (error) {
      if (error.code !== 'E_PICKER_CANCELLED') {
        console.log('Gallery error:', error);
        Alert.alert('Error', 'Unable to select image');
      }
      console.log('err', error);
    }
  };

  const handleCamera = async () => {
    try {
      closeImagePickerSheet();

      const response = await ImagePicker.openCamera({
        width: 300,
        height: 400,
        cropping: true,
      });

      setPostData(prev => ({ ...prev, image: response }));
    } catch (error) {
      console.log('err', error);
      if (error.code !== 'E_PICKER_CANCELLED') {
        console.log('Camera error:', error);
        Alert.alert('Error', 'Unable to capture image');
      }
    }
  };

  const createPostHandler = catchAsyncError(async () => {
    Keyboard.dismiss();

    if (postData.caption.trim() === '') {
      Alert.alert('Validation Error', 'Caption is required');
      return;
    } else if (postData.location.trim() === '') {
      Alert.alert('Validation Error', 'Location is required');
      return;
    } else if (!postData.image || '') {
      Alert.alert('Validation Error', 'Image is required');
      return;
    }

    setisLoading(true);

    const result = await uploadImageToCloundinary(postData.image);

    const finalPostData = {
      ...postData,
      image: result.secure_url,
    };

    await createPostService(finalPostData, uid);
    setPostData({
      caption: '',
      location: '',
      image: null,
    });

    setisLoading(false);
    navigation.navigate(StackRouteName.MAIN_LAYOUT_SCREEN, {
      screen: TabRouteName.PROFILE,
    });
  });

  const onChangeText = (key, value) => {
    setPostData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeAreaContainer}>
        <ChatHeader type="CreatePost" name="Create Post" />
        <View style={styles.contentContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.labelText}>Caption :</Text>
            <InputField
              placeholder="Enter Caption Here..."
              name="caption"
              data={postData.caption}
              onChangeText={onChangeText}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.labelText}>Location :</Text>
            <InputField
              placeholder="Enter Location Here..."
              name="location"
              data={postData.location}
              onChangeText={onChangeText}
            />
          </View>

          <View style={styles.inputContainer}>
            <ImgPostButton
              onPress={openImagePickerSheet}
              image={postData.image}
              onRemove={() => {
                setPostData(prev => ({
                  ...prev,
                  image: null,
                }));
              }}
            />
          </View>

          <View style={styles.btnPostContainer} onPress={createPostHandler}>
            <AuthButton
              title="Create Post"
              onPress={createPostHandler}
              isLoading={isLoading}
            />
          </View>
        </View>

        <BottomSheetModal
          ref={bottomSheetModalRef}
          snapPoints={['35%']}
          enablePanDownToClose={true}
          backgroundStyle={{
            backgroundColor: COLORS.tabBackgorundColor,
          }}
          handleIndicatorStyle={{
            backgroundColor: COLORS.secondaryColor,
          }}
        >
          <BottomSheetView style={styles.sheetContent}>
            <Text style={styles.sheetTitle}>Upload Image</Text>
            <View style={styles.btnContainer}>
              <View style={styles.btnContentContainer}>
                <MediaOptionButton name="Camera" onPress={handleCamera} />
                <Text style={styles.mediaText}>Camera</Text>
              </View>
              <View style={styles.btnContentContainer}>
                <MediaOptionButton name="Gallery" onPress={handleGallery} />
                <Text style={styles.mediaText}>Gallery</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={closeImagePickerSheet}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </BottomSheetView>
        </BottomSheetModal>
      </SafeAreaView>
    </View>
  );
};

export default CreatePost;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  safeAreaContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.primaryColor,
  },

  contentContainer: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: scaleHeight(10),
  },

  inputContainer: {
    width: '100%',
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(10),
    marginLeft: scaleWidth(10),
    gap: scaleModerate(5),
  },

  btnPostContainer: {
    width: '100%',
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(10),
    marginLeft: scaleWidth(10),
  },

  labelText: {
    color: COLORS.secondaryColor,
    ...TYPOGRAPHY.h7,
  },

  sheetContent: {
    flex: 1,
    padding: scaleWidth(20),
    backgroundColor: COLORS.tabBackgorundColor,
    gap: scaleModerate(10),
  },

  sheetTitle: {
    ...TYPOGRAPHY.h5,
    marginBottom: scaleHeight(10),
    color: COLORS.secondaryColor,
  },

  btnContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(20),
  },

  btnContentContainer: {
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(10),
    display: 'flex',
    alignItems: 'center',
    gap: scaleModerate(5),
  },

  mediaText: {
    ...TYPOGRAPHY.h6,
    color: COLORS.secondaryColor,
  },

  cancelBtn: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.tabBackgorundColor,
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(10),
    borderRadius: scaleModerate(11),
    marginBottom: scaleModerate(10),
  },
  cancelBtnText: {
    ...TYPOGRAPHY.h6,
    color: COLORS.criticalColor,
  },
});
