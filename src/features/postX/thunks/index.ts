import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Comment } from "../types";
import { fetchPostApi, fetchCommentsApi } from "../../../api/postsApi";

export const fetchPost = createAsyncThunk("posts/fetchPost", async (id: number) => {
  return await fetchPostApi(id);
});

export const fetchComments = createAsyncThunk<Comment[], number>(
"comments/fetchComments",
  async (postId) => {
    return await fetchCommentsApi(postId);
  }
);
