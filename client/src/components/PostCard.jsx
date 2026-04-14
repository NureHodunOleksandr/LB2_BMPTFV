import { useState } from "react";
import { Link } from "react-router-dom";

import CommentList from "./CommentList";

function PostCard({ currentUser, onCommentSubmit, post, showCommentForm = true, showDetailsLink = true }) {
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCommentSubmit = async (event) => {
    event.preventDefault();

    if (!commentText.trim()) {
      setCommentError("Текст коментаря не може бути порожнім.");
      return;
    }

    try {
      setSubmitting(true);
      setCommentError("");
      await onCommentSubmit(post.id, commentText);
      setCommentText("");
    } catch (submitError) {
      setCommentError(submitError.message || "Не вдалося додати коментар.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <article className="card post-card">
      <div className="post-head">
        <div className="post-author">
          <img src={post.author?.avatar} alt={post.author?.fullName || "Аватар користувача"} />
          <div>
            <Link className="post-author-link" to={`/users/${post.authorId}`}>
              {post.author?.fullName || "Невідомий користувач"}
            </Link>
            <span>@{post.author?.username || "невідомо"}</span>
          </div>
        </div>

        <span className="timestamp">{new Date(post.createdAt).toLocaleString()}</span>
      </div>

      <p className="post-content">{post.content}</p>

      <div className="post-stats">
        <span>{post.likesCount} вподобань</span>
        <span>{post.commentsCount} коментарів</span>
        {showDetailsLink ? (
          <Link className="text-link" to={`/posts/${post.id}`}>
            Відкрити деталі
          </Link>
        ) : null}
      </div>

      <div className="post-comments">
        <CommentList comments={post.comments} />
      </div>

      {showCommentForm && onCommentSubmit ? (
        <form className="inline-form" onSubmit={handleCommentSubmit}>
          <textarea
            rows="2"
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            placeholder={
              currentUser ? `Залиште коментар від імені ${currentUser.fullName}...` : "Спочатку виберіть активного користувача, щоб залишити коментар."
            }
            disabled={!currentUser || submitting}
          />
          {commentError ? <p className="form-error">{commentError}</p> : null}
          <button className="button button-secondary" type="submit" disabled={!currentUser || submitting}>
            {submitting ? "Надсилання..." : "Додати коментар"}
          </button>
        </form>
      ) : null}
    </article>
  );
}

export default PostCard;
