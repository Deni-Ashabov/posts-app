import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Comment } from "../types";
import * as api from "../../../api/postsApi";

export const fetchPost = createAsyncThunk("posts/fetchPost", async (id: number) => {
  return await api.fetchPostApi(id);
});

export const fetchComments = createAsyncThunk<Comment[], number>(
"comments/fetchComments",
  async (postId) => {
    return await api.fetchCommentsApi(postId);
  }
);
