import type { RootState } from "../../../app/store";

export const selectCurrentPost = (state: RootState) => state.postX.item;
export const selectPostXLoading = (state: RootState) => state.postX.loading;

export const selectComments = (state: RootState) => state.comments.items;
export const selectCommentsLoading = (state: RootState) => state.comments.loading;