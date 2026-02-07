import type { Post } from "../../posts/types";

export interface PostXState {
  item: Post | null,
  loading: boolean,
  error: string | null,
}

export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

export interface CommentsState {
  items: Comment[];
  loading: boolean;
  error: string | null;
}