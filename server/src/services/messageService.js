const ApiError = require("../utils/ApiError");
const { parseId, requireText } = require("../utils/validation");
const { getNextId, readDb, writeDb } = require("./dbService");

const getUserSummary = (users, userId) => {
  const user = users.find((entry) => entry.id === userId);

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    username: user.username,
    fullName: user.fullName,
    avatar: user.avatar
  };
};

const enrichMessage = (message, users) => ({
  ...message,
  sender: getUserSummary(users, message.senderId),
  receiver: getUserSummary(users, message.receiverId)
});

const requireUser = (users, userId) => {
  const user = users.find((entry) => entry.id === userId);
  if (!user) {
    throw new ApiError(404, "Користувача не знайдено.");
  }

  return user;
};

const sortMessagesAsc = (messages) =>
  [...messages].sort((first, second) => new Date(first.createdAt).getTime() - new Date(second.createdAt).getTime());

const getMessages = async (userIdValue) => {
  const data = await readDb();
  let messages = data.messages;

  if (userIdValue !== undefined) {
    const userId = parseId(userIdValue, "user id");
    requireUser(data.users, userId);
    messages = messages.filter((message) => message.senderId === userId || message.receiverId === userId);
  }

  return sortMessagesAsc(messages).map((message) => enrichMessage(message, data.users));
};

const getDialog = async (user1Value, user2Value) => {
  const user1 = parseId(user1Value, "user id");
  const user2 = parseId(user2Value, "user id");
  const data = await readDb();

  requireUser(data.users, user1);
  requireUser(data.users, user2);

  const dialog = data.messages.filter(
    (message) =>
      (message.senderId === user1 && message.receiverId === user2) ||
      (message.senderId === user2 && message.receiverId === user1)
  );

  return sortMessagesAsc(dialog).map((message) => enrichMessage(message, data.users));
};

const createMessage = async ({ senderId, receiverId, text }) => {
  const parsedSenderId = parseId(senderId, "sender id");
  const parsedReceiverId = parseId(receiverId, "receiver id");
  const safeText = requireText(text, "Message text");

  if (parsedSenderId === parsedReceiverId) {
    throw new ApiError(400, "Користувач не може надсилати приватні повідомлення самому собі.");
  }

  const data = await readDb();
  requireUser(data.users, parsedSenderId);
  requireUser(data.users, parsedReceiverId);

  const message = {
    id: getNextId(data.messages),
    senderId: parsedSenderId,
    receiverId: parsedReceiverId,
    text: safeText,
    createdAt: new Date().toISOString()
  };

  data.messages.push(message);
  await writeDb(data);

  return enrichMessage(message, data.users);
};

module.exports = {
  createMessage,
  getDialog,
  getMessages
};
