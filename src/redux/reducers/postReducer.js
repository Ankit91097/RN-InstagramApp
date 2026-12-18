import { createSlice } from '@reduxjs/toolkit';
import { getAllPost, toggleLike } from '../actions/postActions';

const initialState = {
  posts: [],
  isLoading: null,
  error: null,
};
const postSlice = createSlice({
  name: 'posts',
  initialState,
  extraReducers: builder => {
    builder
      .addCase(getAllPost.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAllPost.fulfilled, (state, actions) => {
        state.isLoading = false;
        state.posts = actions.payload;
        state.error = null;
      })
      .addCase(getAllPost.rejected, (state, actions) => {
        state.isLoading = false;
        state.error = actions.payload;
      });

    builder.addCase(toggleLike.fulfilled, (state, actions) => {
      const { postId, isLiked } = actions.payload;

      const post = state.posts.find(item => item.id === postId);

      if (post) {
        post.isLiked = isLiked;
        post.likesCount = Math.max(0, post.likesCount + (isLiked ? 1 : -1));
      }
    });
  },
});

export default postSlice.reducer;
