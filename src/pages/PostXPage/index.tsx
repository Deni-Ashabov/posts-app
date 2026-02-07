import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { clearCurrentPost } from "../../features/posts/slices/postsSlice";
import { Layout } from "../../shared/components/Layout";
import { selectCurrentPost, selectPostXLoading } from "../../features/postX/selectors";
import { clearComments } from "../../features/postX/slices/commentsSlice";
import { fetchComments, fetchPost } from "../../features/postX/thunks";
import styles from './style.module.scss';
import { deletePost } from "../../features/posts/thunks";
import { PostXComments } from "../../features/postX/components/PostXComments";
import { updatePost } from "../../shared/thunks/posts";

export const PostXPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const postX = useAppSelector(selectCurrentPost);
  const postXLoading = useAppSelector(selectPostXLoading);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    dispatch(clearCurrentPost());
    dispatch(clearComments());

    if (id) {
      dispatch(fetchPost(Number(id)));
      dispatch(fetchComments(Number(id)));
    }
  }, [id, dispatch]);

  const handleSave = () => {
    if (!postX) return;

    dispatch(
      updatePost({
        id: postX.id,
        title,
        body,
      })
    );

    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!postX) return;

    await dispatch(deletePost(postX.id));

    navigate("/");
  };

  const handleEdit = () => {
    if (!postX) return;

    setTitle(postX.title);
    setBody(postX.body);
    setIsEditing(true);
  }

  if (postXLoading) {
    return <Layout>Loading...</Layout>;
  }

  if (!postX) {
    return <Layout>Post is not found</Layout>;
  }

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.header}>
          {isEditing ? (
            <input
              className={styles.titleInput}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          ) : (
            <h1>{postX.title}</h1>
          )}

          <div className={styles.actions}>
            {isEditing ? (
              <>
                <button className={styles.button} onClick={handleSave}>
                  Save
                </button>
                <button
                  className={`${styles.button} ${styles.buttonSecondary}`}
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  className={styles.button}
                  onClick={handleEdit}
                >
                  Edit
                </button>
                <button
                  className={`${styles.button} ${styles.buttonDanger}`}
                  onClick={handleDelete}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>

        {isEditing ? (
          <textarea
            className={styles.bodyTextarea}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        ) : (
          <p>{postX.body}</p>
        )}

        <PostXComments />
      </div>
    </Layout>
  );
};
