function CommentList({ comments }) {
  if (!comments.length) {
    return <p className="empty-inline">Коментарів ще немає.</p>;
  }

  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <article className="comment-card" key={comment.id}>
          <img src={comment.author?.avatar} alt={comment.author?.fullName || "Аватар користувача"} />
          <div>
            <div className="comment-meta">
              <strong>{comment.author?.fullName || "Невідомий користувач"}</strong>
              <span>{new Date(comment.createdAt).toLocaleString()}</span>
            </div>
            <p>{comment.content}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default CommentList;
