import { createAsyncThunk } from "@reduxjs/toolkit";
import { updatePostApi } from "../../api/postsApi";
import type { PostUpdate } from "../types/posts";

export const updatePost = createAsyncThunk("posts/updatePost", async (post: PostUpdate) => {
  return await updatePostApi(post);
});
