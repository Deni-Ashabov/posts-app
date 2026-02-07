import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPostsApi, createPostApi, deletePostApi } from "../../../api/postsApi";
import type { PostCreate } from "../types";

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  return await fetchPostsApi();
});

export const createPost = createAsyncThunk("posts/createPost", async (post: PostCreate) => {
  return await createPostApi(post);
});

export const deletePost = createAsyncThunk("posts/deletePost", async (id: number) => {
  return await deletePostApi(id);
});
