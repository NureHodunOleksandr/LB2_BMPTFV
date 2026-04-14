import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { socialApi } from "../api/socialApi";
import FriendsList from "../components/FriendsList";
import PostCard from "../components/PostCard";
import { useCurrentUser } from "../hooks/useCurrentUser";

function UserProfilePage() {
  const { id } = useParams();
  const { currentUser, refreshUsers } = useCurrentUser();
  const [user, setUser] = useState(null);
  const [friends, setFriends] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  const loadProfile = async () => {
    setLoading(true);

    try {
      const [userData, friendsData, postsData] = await Promise.all([
        socialApi.getUser(id),
        socialApi.getUserFriends(id),
        socialApi.getPostsByUser(id)
      ]);

      setUser(userData);
      setFriends(friendsData);
      setPosts(postsData);
      setError("");
    } catch (fetchError) {
      setError(fetchError.message || "Не вдалося завантажити профіль користувача.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, [id]);

  const isOwnProfile = currentUser?.id === user?.id;
  const isFriend = Boolean(currentUser && friends.some((friend) => friend.id === currentUser.id));

  const handleFriendAction = async () => {
    if (!currentUser || !user) {
      setActionError("Спочатку виберіть активного користувача.");
      return;
    }

    if (currentUser.id === user.id) {
      return;
    }

    try {
      setActionLoading(true);
      setActionError("");

      if (isFriend) {
        await socialApi.removeFriend(currentUser.id, user.id);
      } else {
        await socialApi.addFriend(currentUser.id, user.id);
      }

      await Promise.all([loadProfile(), refreshUsers()]);
    } catch (submitError) {
      setActionError(submitError.message || "Не вдалося оновити список друзів.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleAddComment = async (postId, content) => {
    if (!currentUser) {
      throw new Error("Спочатку виберіть активного користувача, щоб додати коментар.");
    }

    await socialApi.addComment(postId, {
      authorId: currentUser.id,
      content
    });

    await loadProfile();
  };

  if (loading) {
    return <div className="card empty-card">Завантаження профілю...</div>;
  }

  if (error) {
    return <div className="banner banner-error">{error}</div>;
  }

  return (
    <section className="page">
      <div className="profile-card card">
        <div className="profile-main">
          <img className="profile-avatar" src={user.avatar} alt={user.fullName} />
          <div>
            <p className="eyebrow">Профіль користувача</p>
            <h2>{user.fullName}</h2>
            <p className="profile-handle">@{user.username}</p>
            <p className="profile-bio">{user.bio}</p>
            <a className="text-link" href={`mailto:${user.email}`}>
              {user.email}
            </a>
          </div>
        </div>

        <div className="profile-actions">
          <div className="status-card">
            <strong>{friends.length}</strong>
            <span>Друзі</span>
          </div>
          <div className="status-card">
            <strong>{posts.length}</strong>
            <span>Опубліковані дописи</span>
          </div>
          {!isOwnProfile ? (
            <button className="button button-primary" onClick={handleFriendAction} disabled={actionLoading}>
              {actionLoading ? "Оновлення..." : isFriend ? "Видалити з друзів" : "Додати в друзі"}
            </button>
          ) : (
            <div className="status-pill">Це ваш активний профіль.</div>
          )}
        </div>

        {actionError ? <p className="form-error">{actionError}</p> : null}
      </div>

      <div className="profile-grid">
        <section className="card">
          <div className="card-header">
            <h3>Список друзів</h3>
            <span>Зберігається на сервері та оновлюється через REST API.</span>
          </div>
          <FriendsList friends={friends} />
        </section>

        <section className="content-stack">
          <div className="card">
            <div className="card-header">
              <h3>Дописи користувача {user.fullName}</h3>
              <span>Стрічка профілю, завантажена з `/api/users/:id/posts`.</span>
            </div>
          </div>

          {!posts.length ? <div className="card empty-card">Цей користувач ще не має дописів.</div> : null}

          {posts.map((post) => (
            <PostCard key={post.id} post={post} currentUser={currentUser} onCommentSubmit={handleAddComment} />
          ))}
        </section>
      </div>
    </section>
  );
}

export default UserProfilePage;
