import { Link } from "react-router-dom";

function UserCard({ currentUserId, user }) {
  return (
    <article className="card user-card">
      <div className="user-card-top">
        <img src={user.avatar} alt={user.fullName} />
        <div>
          <h3>{user.fullName}</h3>
          <p>@{user.username}</p>
        </div>
      </div>

      <p className="user-bio">{user.bio}</p>

      <div className="user-card-footer">
        <span>Друзі: {user.friends?.length || 0}</span>
        {currentUserId === user.id ? <span className="status-pill">Активний</span> : null}
      </div>

      <Link className="button button-primary button-block" to={`/users/${user.id}`}>
        Переглянути профіль
      </Link>
    </article>
  );
}

export default UserCard;
