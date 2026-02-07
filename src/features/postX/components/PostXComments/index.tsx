import styles from './style.module.scss';
import { useAppSelector } from "../../../../app/hooks";
import { selectComments, selectCommentsLoading } from '../../selectors';

export const PostXComments = () => {
  const comments = useAppSelector(selectComments);
  const commentsLoading = useAppSelector(selectCommentsLoading);

  if (commentsLoading) {
    return <p className={styles.loading}>Loading comments...</p>;
  }

  if (!comments.length) {
    return null;
  }

  return (
    <div className={styles.root}>
      <h2>Comments</h2>

      <ul className={styles.comments}>
        {comments.map((comment) => (
          <li key={comment.id}>
            <p>
              <strong>{comment.name}</strong> ({comment.email})
            </p>
            <p>{comment.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
