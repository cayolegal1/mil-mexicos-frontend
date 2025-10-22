import React, { useState } from "react";
import { useComments } from "../../hooks/useSocial";
import { useAuth } from "../../contexts/AuthContext";
import styles from "./comments-section.module.scss";

interface CommentsSectionProps {
  checkinId: number;
  className?: string;
}

const CommentsSection: React.FC<CommentsSectionProps> = ({
  checkinId,
  className,
}) => {
  const { comments, loading, createComment, updateComment, deleteComment } =
    useComments(checkinId);
  const { user } = useAuth();
  const [newCommentText, setNewCommentText] = useState("");
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim() || submitting) return;

    try {
      setSubmitting(true);
      await createComment(newCommentText.trim());
      setNewCommentText("");
    } catch (error) {
      console.error("Error creating comment:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditComment = async (commentId: number) => {
    if (!editText.trim() || submitting) return;

    try {
      setSubmitting(true);
      await updateComment(commentId, editText.trim());
      setEditingCommentId(null);
      setEditText("");
    } catch (error) {
      console.error("Error updating comment:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!confirm("Are you sure you want to delete this comment?")) return;

    try {
      await deleteComment(commentId);
    } catch (error) {
      console.error("Error deleting comment:", error);
    }
  };

  const startEditing = (commentId: number, currentContent: string) => {
    setEditingCommentId(commentId);
    setEditText(currentContent);
  };

  const cancelEditing = () => {
    setEditingCommentId(null);
    setEditText("");
  };

  if (loading) {
    return <div className={styles["loading"]}>Loading comments...</div>;
  }

  return (
    <div className={className || styles["comments-section"]}>
      <div className={styles["comments-header"]}>
        <h4>Comments ({comments.length})</h4>
      </div>

      {/* Comment form */}
      {user && (
        <form onSubmit={handleSubmitComment} className={styles["comment-form"]}>
          <div className={styles["form-group"]}>
            <textarea
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Write a comment..."
              maxLength={500}
              rows={3}
              disabled={submitting}
            />
            <div className={styles["form-actions"]}>
              <span className={styles["char-count"]}>
                {newCommentText.length}/500
              </span>
              <button type="submit" disabled={submitting || !newCommentText.trim()}>
                {submitting ? "Posting..." : "Post Comment"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Comments list */}
      <div className={styles["comments-list"]}>
        {comments.length === 0 ? (
          <p className={styles["no-comments"]}>
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className={styles["comment-item"]}>
              <div className={styles["comment-avatar"]}>
                {comment.user.avatar ? (
                  <img src={comment.user.avatar} alt={comment.user.name} />
                ) : (
                  <div className={styles["avatar-placeholder"]}>
                    {comment.user.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <div className={styles["comment-content"]}>
                <div className={styles["comment-header"]}>
                  <span className={styles["comment-author"]}>
                    {comment.user.name}
                  </span>
                  <span className={styles["comment-date"]}>
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {editingCommentId === comment.id ? (
                  <div className={styles["comment-edit"]}>
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      maxLength={500}
                      rows={3}
                      disabled={submitting}
                    />
                    <div className={styles["edit-actions"]}>
                      <button
                        type="button"
                        onClick={() => handleEditComment(comment.id)}
                        disabled={submitting || !editText.trim()}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={cancelEditing}
                        disabled={submitting}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className={styles["comment-text"]}>{comment.content}</p>

                    {user && user.id === comment.userId && (
                      <div className={styles["comment-actions"]}>
                        <button
                          type="button"
                          onClick={() =>
                            startEditing(comment.id, comment.content)
                          }
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteComment(comment.id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsSection;
