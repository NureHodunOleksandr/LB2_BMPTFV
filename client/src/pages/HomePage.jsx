import { useEffect, useState } from "react";

import { socialApi } from "../api/socialApi";
import PostCard from "../components/PostCard";
import PostForm from "../components/PostForm";
import SearchBar from "../components/SearchBar";
import { useCurrentUser } from "../hooks/useCurrentUser";

function HomePage() {
  const { currentUser } = useCurrentUser();
  const [posts, setPosts] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [health, setHealth] = useState(null);

  const loadPosts = async (query = "") => {
    setLoading(true);

    try {
      const data = query.trim() ? await socialApi.searchPosts(query) : await socialApi.getPosts();
      setPosts(data);
      setError("");
    } catch (fetchError) {
      setError(fetchError.message || "Не вдалося завантажити дописи.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  useEffect(() => {
    const loadHealth = async () => {
      try {
        const response = await socialApi.getHealth();
        setHealth(response);
      } catch {
        setHealth(null);
      }
    };

    loadHealth();
  }, []);

  const handleCreatePost = async (content) => {
    if (!currentUser) {
      throw new Error("Спочатку виберіть активного користувача, щоб створити допис.");
    }

    await socialApi.createPost({
      authorId: currentUser.id,
      content
    });

    await loadPosts(searchValue);
  };

  const handleAddComment = async (postId, content) => {
    if (!currentUser) {
      throw new Error("Спочатку виберіть активного користувача, щоб додати коментар.");
    }

    await socialApi.addComment(postId, {
      authorId: currentUser.id,
      content
    });

    await loadPosts(searchValue);
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Головна стрічка</p>
          <h2>Оновлення проєкту від усієї мережі</h2>
          <p>Переглядайте свіжі дописи, залишайте коментарі та публікуйте нові оновлення від імені активного користувача.</p>
        </div>
        {health ? (
          <div className="status-card">
            <strong>Стан API: {health.status}</strong>
            <span>Стиснення ввімкнено: {health.gzipEnabled ? "так" : "ні"}</span>
          </div>
        ) : null}
      </div>

      <div className="home-grid">
        <aside className="home-sidebar">
          <PostForm disabled={!currentUser} onSubmit={handleCreatePost} />

          <div className="card summary-card">
            <div className="card-header">
              <h3>Пошук у стрічці</h3>
              <span>Фільтруйте дописи за ключовими словами в тексті.</span>
            </div>

            <SearchBar
              value={searchValue}
              placeholder="Пошук дописів за текстом..."
              buttonLabel="Знайти дописи"
              onValueChange={setSearchValue}
              onSearch={() => loadPosts(searchValue)}
              onClear={() => {
                setSearchValue("");
                loadPosts("");
              }}
            />

            <p className="summary-line">
              Кількість знайдених дописів: <strong>{posts.length}</strong>.
            </p>
          </div>
        </aside>

        <div className="content-stack">
          {error ? <div className="banner banner-error">{error}</div> : null}
          {loading ? <div className="card empty-card">Завантаження дописів...</div> : null}
          {!loading && !posts.length ? <div className="card empty-card">За вашим запитом дописів не знайдено.</div> : null}

          {!loading &&
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                currentUser={currentUser}
                onCommentSubmit={handleAddComment}
              />
            ))}
        </div>
      </div>
    </section>
  );
}

export default HomePage;
