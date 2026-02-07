import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../features/posts/slices/postsSlice";
import commentsReducer from "../features/postX/slices/commentsSlice";
import postXReducer from "../features/postX/slices/postXSlice";

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    postX: postXReducer,
    comments: commentsReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
