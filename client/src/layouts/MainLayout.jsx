import { NavLink, Outlet } from "react-router-dom";

import { useCurrentUser } from "../hooks/useCurrentUser";

function MainLayout() {
  const { currentUser, currentUserId, error, loading, selectCurrentUser, users } = useCurrentUser();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <p className="eyebrow">Лабораторний SPA-проєкт</p>
          <h1>Базова соціальна мережа</h1>
          <p className="subtitle">Користувачі, дописи, коментарі, друзі, приватні повідомлення, пошук і відповіді API зі стисненням gzip.</p>
        </div>

        <div className="topbar-controls">
          <label className="user-switcher">
            <span>Активний користувач</span>
            <select
              value={currentUserId || ""}
              onChange={(event) => selectCurrentUser(event.target.value)}
              disabled={loading || users.length === 0}
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.fullName}
                </option>
              ))}
            </select>
          </label>

          {currentUser ? (
            <div className="active-user-chip">
              <img src={currentUser.avatar} alt={currentUser.fullName} />
              <div>
                <strong>{currentUser.fullName}</strong>
                <span>@{currentUser.username}</span>
              </div>
            </div>
          ) : (
            <div className="status-pill">Виберіть користувача, щоб працювати із застосунком.</div>
          )}
        </div>
      </header>

      <nav className="main-nav">
        <NavLink to="/">Головна</NavLink>
        <NavLink to="/users">Користувачі</NavLink>
        <NavLink to="/messages">Повідомлення</NavLink>
      </nav>

      {error ? <div className="banner banner-error">{error}</div> : null}

      <main className="page-shell">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
