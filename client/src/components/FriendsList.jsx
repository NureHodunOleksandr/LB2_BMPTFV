import { Link } from "react-router-dom";

function FriendsList({ friends }) {
  if (!friends.length) {
    return <p className="empty-inline">Друзів ще не додано.</p>;
  }

  return (
    <div className="friends-list">
      {friends.map((friend) => (
        <Link className="friend-row" key={friend.id} to={`/users/${friend.id}`}>
          <img src={friend.avatar} alt={friend.fullName} />
          <div>
            <strong>{friend.fullName}</strong>
            <span>@{friend.username}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default FriendsList;
