import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from '../../constants/colors';
import TYPOGRAPHY from '../../constants/typography';
import { scaleHeight, scaleModerate } from '../../utils/responsive';

const ImgPostButton = ({ onPress, image, onRemove }) => {
  const imageUri = typeof image === 'string' ? image : image?.path;

  return (
    <View style={styles.container}>
      {imageUri ? (
        <View style={styles.previewContainer}>
          <Image
            source={{ uri: imageUri }}
            style={styles.previewImage}
            resizeMode="cover"
          />
          <TouchableOpacity style={styles.removeBtn} onPress={onRemove}>
            <Text style={styles.removeText}>✕</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.postImgBtn} onPress={onPress}>
          <Text style={styles.postImgBtnText}>Upload Image</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ImgPostButton;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },

  postImgBtn: {
    width: '90%',
    paddingVertical: scaleHeight(20),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: scaleModerate(10),
    borderWidth: scaleModerate(2),
    borderColor: COLORS.actionButtonColor,
    borderStyle: 'dashed',
  },

  postImgBtnText: {
    color: COLORS.secondaryColor,
    ...TYPOGRAPHY.h6,
  },

  previewContainer: {
    width: '90%',
    height: scaleHeight(220),
    borderRadius: scaleModerate(10),
    overflow: 'hidden',
    position: 'relative',
  },

  previewImage: {
    width: '100%',
    height: '100%',
  },

  removeBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: COLORS.criticalColor,
    justifyContent: 'center',
    alignItems: 'center',
  },

  removeText: {
    color: '#fff',
    ...TYPOGRAPHY.h6,
  },
});
