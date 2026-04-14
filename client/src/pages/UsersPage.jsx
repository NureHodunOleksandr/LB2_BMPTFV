import { useEffect, useState } from "react";

import { socialApi } from "../api/socialApi";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import { useCurrentUser } from "../hooks/useCurrentUser";

function UsersPage() {
  const { currentUserId } = useCurrentUser();
  const [users, setUsers] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUsers = async (query = "") => {
    setLoading(true);

    try {
      const data = query.trim() ? await socialApi.searchUsers(query) : await socialApi.getUsers();
      setUsers(data);
      setError("");
    } catch (fetchError) {
      setError(fetchError.message || "Не вдалося завантажити користувачів.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Каталог користувачів</p>
          <h2>Перегляд учасників соціальної мережі</h2>
          <p>Шукайте за логіном або повним іменем і відкривайте профіль, щоб побачити дописи та друзів.</p>
        </div>
      </div>

      <div className="card search-panel">
        <SearchBar
          value={searchValue}
          placeholder="Пошук користувачів за логіном або ім’ям..."
          buttonLabel="Знайти користувачів"
          onValueChange={setSearchValue}
          onSearch={() => loadUsers(searchValue)}
          onClear={() => {
            setSearchValue("");
            loadUsers("");
          }}
        />
      </div>

      {error ? <div className="banner banner-error">{error}</div> : null}
      {loading ? <div className="card empty-card">Завантаження користувачів...</div> : null}
      {!loading && !users.length ? <div className="card empty-card">За вашим запитом користувачів не знайдено.</div> : null}

      <div className="users-grid">
        {!loading &&
          users.map((user) => <UserCard key={user.id} user={user} currentUserId={currentUserId} />)}
      </div>
    </section>
  );
}

export default UsersPage;
