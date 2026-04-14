import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { socialApi } from "../api/socialApi";
import PostCard from "../components/PostCard";
import { useCurrentUser } from "../hooks/useCurrentUser";

function PostDetailsPage() {
  const { id } = useParams();
  const { currentUser } = useCurrentUser();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPost = async () => {
    setLoading(true);

    try {
      const data = await socialApi.getPost(id);
      setPost(data);
      setError("");
    } catch (fetchError) {
      setError(fetchError.message || "Не вдалося завантажити допис.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPost();
  }, [id]);

  const handleAddComment = async (postId, content) => {
    if (!currentUser) {
      throw new Error("Спочатку виберіть активного користувача, щоб додати коментар.");
    }

    await socialApi.addComment(postId, {
      authorId: currentUser.id,
      content
    });

    await loadPost();
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Деталі допису</p>
          <h2>Повний перегляд допису з коментарями</h2>
          <p>Перегляньте всю гілку обговорення та додайте новий коментар від активного користувача.</p>
        </div>
      </div>

      {error ? <div className="banner banner-error">{error}</div> : null}
      {loading ? <div className="card empty-card">Завантаження допису...</div> : null}
      {!loading && !post ? <div className="card empty-card">Допис не знайдено.</div> : null}
      {!loading && post ? (
        <PostCard
          post={post}
          currentUser={currentUser}
          onCommentSubmit={handleAddComment}
          showDetailsLink={false}
        />
      ) : null}
    </section>
  );
}

export default PostDetailsPage;
