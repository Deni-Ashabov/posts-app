import { createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../../../api/postsApi";
import type { PostCreate } from "../types";

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  return await api.fetchPostsApi();
});

export const createPost = createAsyncThunk("posts/createPost", async (post: PostCreate) => {
  return await api.createPostApi(post);
});

export const deletePost = createAsyncThunk("posts/deletePost", async (id: number) => {
  return await api.deletePostApi(id);
});
