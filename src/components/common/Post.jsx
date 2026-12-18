import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import PostProfileImage from './PostProfileImage';
import AntDesign from '@react-native-vector-icons/ant-design';
import COLORS from '../../constants/colors';
import Ionicons from '@react-native-vector-icons/ionicons';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import { scaleHeight, scaleModerate, scaleWidth } from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';
import { useDispatch } from 'react-redux';
import { toggleLike } from '../../redux/actions/postActions';

const Post = ({ item }) => {
  const dispatch = useDispatch();
  const handleLike = async () => {
    try {
      await dispatch(
        toggleLike({
          postId: item.id,
          isLiked: item.isLiked,
          userId: item.userId,
        }),
      );
    } catch (error) {
      console.log('error');
    }
  };
  return (
    <View style={styles.postContainer}>
      <View style={styles.headerContainer}>
        <View style={styles.headerProfileImage}>
          <PostProfileImage profileImage={item.user.profileImage} />
        </View>
        <View style={styles.parentContentContainer}>
          <View style={styles.contentContainer}>
            <Text style={styles.contentContainerName}>{item.user.name}</Text>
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
            uri: `${item.imageUrl}`,
          }}
        />
      </View>
      <View style={styles.commentParentContainer}>
        <View style={styles.actionIconContainer}>
          <View style={styles.likeContainer}>
            {item.isLiked ? (
              <TouchableOpacity onPress={handleLike}>
                <Ionicons name="heart" color={COLORS.criticalColor} size={30} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={handleLike}>
                <Ionicons
                  name="heart-outline"
                  color={COLORS.secondaryColor}
                  size={30}
                />
              </TouchableOpacity>
            )}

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
          <Text style={styles.likeCountText}>{item.likesCount} likes</Text>
          <Text style={styles.caption}>
            {item.user.name} - {item.caption}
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
