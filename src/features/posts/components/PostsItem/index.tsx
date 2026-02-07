import { useState } from "react";
import { deletePost } from "../../thunks";
import type { Post } from "../../types";

import styles from './style.module.scss';
import { Link } from "react-router-dom";
import { updatePost } from "../../../../shared/thunks/posts";
import { useAppDispatch } from "../../../../app/hooks";

interface Props {
  postItem: Post
}

export const PostsItem: React.FC<Props> = ({ postItem }) => {
  const dispatch = useAppDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(postItem.title);
  const [body, setBody] = useState(postItem.body);

  const handleDelete = () => {
    dispatch(deletePost(postItem.id));
  };

  const handleSave = () => {
    dispatch(updatePost({ id: postItem.id, title, body }));
    setIsEditing(false);
  };

  return (
    <li className={styles.item}>
      {isEditing ? (
        <>
          <input
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className={styles.textarea}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </>
      ) : (
        <>
          <h3 className={styles.itemTitle}>
            <Link to={`/posts/${postItem.id}`}>{postItem.title}</Link>
          </h3>
          <p className={styles.itemBody}>{postItem.body}</p>
        </>
      )}

      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button onClick={handleSave} className={styles.button}>
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className={`${styles.button} ${styles.buttonDanger}`}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)} className={styles.button}>
              Edit
            </button>
            <button
              onClick={handleDelete}
              className={`${styles.button} ${styles.buttonDanger}`}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
};
