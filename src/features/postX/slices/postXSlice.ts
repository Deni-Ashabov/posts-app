import { createSlice } from "@reduxjs/toolkit";
import { fetchPost } from "../thunks";
import type { PostXState } from "../types";
import { updatePost } from "../../../shared/thunks/posts";

const initialState: PostXState = {
  item: null,
  loading: false,
  error: null,
};

const postXSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    clearCurrentPost: (state) => {
      state.item = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPost.fulfilled, (state, action) => {
        state.loading = false;
        state.item = action.payload;
      })
      .addCase(fetchPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch post";
        state.item = null;
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        state.item = action.payload;
      });
  },
});

export const { clearCurrentPost } = postXSlice.actions;
export default postXSlice.reducer;
