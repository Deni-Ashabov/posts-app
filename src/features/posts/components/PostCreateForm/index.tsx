import { useState } from "react";
import { createPost } from "../../thunks";

import styles from './style.module.scss';
import { useAppDispatch } from "../../../../app/hooks";

export const PostCreateForm: React.FC = () => {
  const dispatch = useAppDispatch();

  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");

  const isValid = newTitle.trim() && newBody.trim();

  const handleCreate = () => {
    setIsCreating(true);
  };

  const handleSave = () => {
    if (!isValid) return;

    dispatch(createPost({ title: newTitle, body: newBody }));
    setNewTitle("");
    setNewBody("");
    setIsCreating(false);
  };

  const handleCancel = () => setIsCreating(false);

  return (
    <div>
      <button
        className={styles.button}
        onClick={handleCreate}
      >
        Create Post
      </button>
      {isCreating && (
        <div className={styles.createForm}>
          <input
            className={styles.input}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Title"
          />
          <textarea
            className={styles.textarea}
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder="Body"
          />
          <div className={styles.actions}>
            <button className={styles.button} onClick={handleSave} disabled={!isValid}>
              Save
            </button>
            <button
              className={`${styles.button} ${styles.buttonSecondary}`}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
