import type { Post, PostCreate } from '../features/posts/types';
import type { Comment } from '../features/postX/types';
import type { PostUpdate } from '../shared/types/posts';
import api from './axiosInstance';

export const fetchPostsApi = async () => {
  const response = await api.get<Post[]>("/posts");
  return response.data;
};

export const fetchPostApi = async (id: number) => {
  const response = await api.get<Post>(`/posts/${id}`);
  return response.data;
};

export const createPostApi = async (post: PostCreate) => {
  const response = await api.post<Post>("/posts", post);
  return response.data;
};

export const updatePostApi = async (post: PostUpdate) => {
  const response = await api.patch<Post>(`/posts/${post.id}`, post);
  return response.data;
};

export const deletePostApi = async (id: number) => {
  await api.delete(`/posts/${id}`);
  return id;
};

export const fetchCommentsApi = async (postId: number) => {
  const response = await api.get<Comment[]>(`/posts/${postId}/comments`);
  return response.data;
};

export default api;
