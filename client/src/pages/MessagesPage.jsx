import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { socialApi } from "../api/socialApi";
import MessageForm from "../components/MessageForm";
import MessageList from "../components/MessageList";
import { useCurrentUser } from "../hooks/useCurrentUser";

function MessagesPage() {
  const { currentUser, users } = useCurrentUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const [allMessages, setAllMessages] = useState([]);
  const [dialogMessages, setDialogMessages] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDialog, setLoadingDialog] = useState(true);
  const [error, setError] = useState("");

  const otherUsers = users.filter((user) => user.id !== currentUser?.id);
  const selectedPartnerId = Number(searchParams.get("with")) || null;
  const selectedPartner = otherUsers.find((user) => user.id === selectedPartnerId) || otherUsers[0] || null;

  const loadList = async () => {
    if (!currentUser) {
      setAllMessages([]);
      setLoadingList(false);
      return;
    }

    setLoadingList(true);

    try {
      const data = await socialApi.getMessages(currentUser.id);
      setAllMessages(data);
      setError("");
    } catch (fetchError) {
      setError(fetchError.message || "Не вдалося завантажити повідомлення.");
    } finally {
      setLoadingList(false);
    }
  };

  const loadDialog = async (partnerId) => {
    if (!currentUser || !partnerId) {
      setDialogMessages([]);
      setLoadingDialog(false);
      return;
    }

    setLoadingDialog(true);

    try {
      const data = await socialApi.getDialog(currentUser.id, partnerId);
      setDialogMessages(data);
      setError("");
    } catch (fetchError) {
      setError(fetchError.message || "Не вдалося завантажити діалог.");
    } finally {
      setLoadingDialog(false);
    }
  };

  useEffect(() => {
    if (!selectedPartner && otherUsers.length) {
      setSearchParams({ with: String(otherUsers[0].id) }, { replace: true });
    }
  }, [otherUsers, selectedPartner, setSearchParams]);

  useEffect(() => {
    loadList();
  }, [currentUser?.id]);

  useEffect(() => {
    if (selectedPartner) {
      loadDialog(selectedPartner.id);
    }
  }, [currentUser?.id, selectedPartner?.id]);

  const partnerCards = otherUsers
    .map((user) => {
      const relatedMessages = allMessages.filter(
        (message) =>
          (message.senderId === currentUser?.id && message.receiverId === user.id) ||
          (message.receiverId === currentUser?.id && message.senderId === user.id)
      );

      const lastMessage = relatedMessages[relatedMessages.length - 1] || null;

      return {
        ...user,
        lastMessage
      };
    })
    .sort((first, second) => {
      const firstTime = first.lastMessage ? new Date(first.lastMessage.createdAt).getTime() : 0;
      const secondTime = second.lastMessage ? new Date(second.lastMessage.createdAt).getTime() : 0;

      if (firstTime === secondTime) {
        return first.fullName.localeCompare(second.fullName);
      }

      return secondTime - firstTime;
    });

  const handleSendMessage = async (text) => {
    if (!currentUser || !selectedPartner) {
      throw new Error("Спочатку виберіть активного користувача та співрозмовника.");
    }

    await socialApi.sendMessage({
      senderId: currentUser.id,
      receiverId: selectedPartner.id,
      text
    });

    await Promise.all([loadList(), loadDialog(selectedPartner.id)]);
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Приватні повідомлення</p>
          <h2>Діалоги між користувачами</h2>
          <p>Відкрийте діалог, перегляньте історію листування та надішліть нове приватне повідомлення від активного користувача.</p>
        </div>
      </div>

      {error ? <div className="banner banner-error">{error}</div> : null}

      <div className="messages-grid">
        <aside className="card dialog-list-card">
          <div className="card-header">
            <h3>Діалоги</h3>
            <span>{loadingList ? "Завантаження..." : "Виберіть користувача, щоб відкрити розмову."}</span>
          </div>

          <div className="dialog-list">
            {partnerCards.map((user) => (
              <button
                className={`dialog-row ${selectedPartner?.id === user.id ? "dialog-row-active" : ""}`}
                key={user.id}
                onClick={() => setSearchParams({ with: String(user.id) })}
                type="button"
              >
                <img src={user.avatar} alt={user.fullName} />
                <div>
                  <strong>{user.fullName}</strong>
                  <span>@{user.username}</span>
                  <p>{user.lastMessage?.text || "Повідомлень ще немає. Почніть розмову."}</p>
                </div>
              </button>
            ))}

            {!partnerCards.length && !loadingList ? (
              <p className="empty-inline">Немає інших користувачів для листування.</p>
            ) : null}
          </div>
        </aside>

        <div className="content-stack">
          <section className="card">
            <div className="card-header">
              <h3>{selectedPartner ? `Діалог з ${selectedPartner.fullName}` : "Виберіть діалог"}</h3>
              <span>
                {selectedPartner
                  ? `Листування між ${currentUser?.fullName || "активним користувачем"} та ${selectedPartner.fullName}.`
                  : "Виберіть користувача на панелі ліворуч."}
              </span>
            </div>

            {loadingDialog ? (
              <div className="empty-inline">Завантаження діалогу...</div>
            ) : (
              <MessageList currentUserId={currentUser?.id} messages={dialogMessages} />
            )}
          </section>

          <MessageForm disabled={!selectedPartner || !currentUser} onSubmit={handleSendMessage} />
        </div>
      </div>
    </section>
  );
}

export default MessagesPage;
