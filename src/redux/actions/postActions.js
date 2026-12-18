import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllPostService,
  likePostService,
  unlikePostService,
} from '../../services/postService';

export const getAllPost = createAsyncThunk(
  'post/getAllPost',
  async (uid, { rejectWithValue }) => {
    try {
      const response = await getAllPostService(uid);
      return response;
    } catch (error) {
      console.log('err', error);
      return rejectWithValue(error.message);
    }
  },
);

export const toggleLike = createAsyncThunk(
  'post/toggleLike',
  async ({ postId, isLiked, userId }, { rejectWithValue }) => {
    try {
      let result;

      if (isLiked) {
        await unlikePostService(postId, userId);
        result = false;
      } else {
        await likePostService(postId, userId);
        result = true;
      }

      return {
        postId,
        isLiked: result,
      };
    } catch (error) {
      console.log('err', error);
      return rejectWithValue(error.message);
    }
  },
);
