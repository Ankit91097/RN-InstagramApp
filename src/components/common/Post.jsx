import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import PostProfileImage from './PostProfileImage';
import AntDesign from '@react-native-vector-icons/ant-design';
import COLORS from '../../constants/colors';
import Ionicons from '@react-native-vector-icons/ionicons';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';

const Post = ({ item }) => {
  return (
    <View style={styles.postContainer}>
      <View style={styles.headerContainer}>
        <View style={styles.headerProfileImage}>
          <PostProfileImage profileImage={item.profileImage} />
        </View>
        <View style={styles.parentContentContainer}>
          <View style={styles.contentContainer}>
            <Text style={styles.contentContainerName}>{item.name}</Text>
            <Text style={styles.contentContainerLocation}>{item.location}</Text>
          </View>
          <TouchableOpacity>
            <AntDesign name="more" color={COLORS.secondaryColor} size={25} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.postImageContainer}>
        <Image
          style={styles.postImage}
          source={{
            uri: `${item.postImage}`,
          }}
        />
      </View>
      <View style={styles.commentParentContainer}>
        <View style={styles.actionIconContainer}>
          <View style={styles.likeContainer}>
            <TouchableOpacity>
              <Ionicons
                name="heart-outline"
                color={COLORS.secondaryColor}
                size={30}
              />
            </TouchableOpacity>

            <TouchableOpacity>
              <FontAwesome
                name="comment-o"
                color={COLORS.secondaryColor}
                size={28}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <FontAwesome
                name="send"
                color={COLORS.secondaryColor}
                size={25}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity>
            <Ionicons
              name="bookmark-outline"
              color={COLORS.secondaryColor}
              size={28}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.captionContainer}>
          <Text style={styles.likeCountText}>{item.likes} likes</Text>
          <Text style={styles.caption}>
            Nitesh Patel - Lorem ipsum dolor, sit amet consectetur adipisicing
            elit. Nam error minima ipsum reiciendis maiores officiis.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Post;

const styles = StyleSheet.create({
  postContainer: {
    width: '100%',
    paddingBottom: scaleHeight(12),
  },
  headerContainer: {
    width: '100%',
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(8),
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerProfileImage: {
    marginRight: scaleWidth(8),
  },
  parentContentContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(4),
  },
  contentContainer: {
    flex: 1,
  },
  contentContainerName: {
    ...TYPOGRAPHY.h6,
    color: COLORS.secondaryColor,
  },
  contentContainerLocation: {
    ...TYPOGRAPHY.h8,
    color: COLORS.secondaryColor,
  },
  postImageContainer: {
    width: '100%',
    height: scaleHeight(300),
  },
  postImage: {
    width: '100%',
    aspectRatio: 1,
    resizeMode: 'cover',
  },
  commentParentContainer: {
    width: '100%',
    paddingTop: scaleHeight(6),
  },
  actionIconContainer: {
    width: '100%',
    paddingHorizontal: scaleWidth(12),
    paddingVertical: scaleHeight(6),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  likeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleModerate(10),
  },
  captionContainer: {
    width: '100%',
    paddingHorizontal: scaleWidth(12),
    gap: scaleHeight(4),
  },
  likeCountText: {
    ...TYPOGRAPHY.h6,
    color: COLORS.secondaryColor,
  },
  caption: {
    ...TYPOGRAPHY.h8,
    color: COLORS.secondaryColor,
  },
});
