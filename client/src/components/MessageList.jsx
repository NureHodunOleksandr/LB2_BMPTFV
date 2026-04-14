function MessageList({ currentUserId, messages }) {
  if (!messages.length) {
    return <p className="empty-inline">У цьому діалозі ще немає повідомлень.</p>;
  }

  return (
    <div className="message-list">
      {messages.map((message) => {
        const isOwnMessage = message.senderId === currentUserId;

        return (
          <article className={`message-bubble ${isOwnMessage ? "message-own" : ""}`} key={message.id}>
            <div className="message-author">{isOwnMessage ? "Ви" : message.sender?.fullName}</div>
            <p>{message.text}</p>
            <span>{new Date(message.createdAt).toLocaleString()}</span>
          </article>
        );
      })}
    </div>
  );
}

export default MessageList;
