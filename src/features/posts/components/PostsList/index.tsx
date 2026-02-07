import React, { useEffect } from "react";
import { fetchPosts } from "../../thunks";
import styles from './style.module.scss';
import { PostsItem } from "../PostsItem";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { selectPosts, selectPostsError, selectPostsLoading } from "../../selectors";
import { PostCreateForm } from "../PostCreateForm";

export const PostsList: React.FC = () => {
  const dispatch = useAppDispatch();

  const posts = useAppSelector(selectPosts);
  const loading = useAppSelector(selectPostsLoading);
  const error = useAppSelector(selectPostsError);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className={styles.wrapper}>
      <PostCreateForm />
      <h1 className={styles.title}>Posts</h1>
      <ul className={styles.list}>
        {posts.map((post) => <PostsItem key={post.id} postItem={post} />)}
      </ul>
    </div>
  );
};
