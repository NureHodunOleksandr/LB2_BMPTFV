const ApiError = require("../utils/ApiError");
const { parseId } = require("../utils/validation");
const { readDb, writeDb } = require("./dbService");

const toPublicUser = (user) => ({
  id: user.id,
  username: user.username,
  fullName: user.fullName,
  email: user.email,
  avatar: user.avatar,
  bio: user.bio,
  friends: user.friends
});

const findUser = (users, id) => users.find((user) => user.id === id);

const requireUser = (users, id) => {
  const user = findUser(users, id);
  if (!user) {
    throw new ApiError(404, "Користувача не знайдено.");
  }

  return user;
};

const getAllUsers = async () => {
  const data = await readDb();
  return data.users.map(toPublicUser).sort((first, second) => first.fullName.localeCompare(second.fullName));
};

const getUserById = async (id) => {
  const userId = parseId(id, "user id");
  const data = await readDb();
  const user = requireUser(data.users, userId);
  return toPublicUser(user);
};

const getFriends = async (id) => {
  const userId = parseId(id, "user id");
  const data = await readDb();
  const user = requireUser(data.users, userId);

  return user.friends
    .map((friendId) => findUser(data.users, friendId))
    .filter(Boolean)
    .map(toPublicUser)
    .sort((first, second) => first.fullName.localeCompare(second.fullName));
};

const searchUsers = async (query) => {
  const normalizedQuery = String(query).trim().toLowerCase();
  const users = await getAllUsers();

  if (!normalizedQuery) {
    return users;
  }

  return users.filter(
    (user) =>
      user.username.toLowerCase().includes(normalizedQuery) ||
      user.fullName.toLowerCase().includes(normalizedQuery)
  );
};

const addFriend = async (userIdValue, friendIdValue) => {
  const userId = parseId(userIdValue, "user id");
  const friendId = parseId(friendIdValue, "friend id");

  if (userId === friendId) {
    throw new ApiError(400, "Користувач не може додати себе в друзі.");
  }

  const data = await readDb();
  const user = requireUser(data.users, userId);
  const friend = requireUser(data.users, friendId);

  if (!user.friends.includes(friendId)) {
    user.friends.push(friendId);
  }

  if (!friend.friends.includes(userId)) {
    friend.friends.push(userId);
  }

  user.friends.sort((first, second) => first - second);
  friend.friends.sort((first, second) => first - second);

  await writeDb(data);

  return toPublicUser(user);
};

const removeFriend = async (userIdValue, friendIdValue) => {
  const userId = parseId(userIdValue, "user id");
  const friendId = parseId(friendIdValue, "friend id");

  const data = await readDb();
  const user = requireUser(data.users, userId);
  const friend = requireUser(data.users, friendId);

  user.friends = user.friends.filter((id) => id !== friendId);
  friend.friends = friend.friends.filter((id) => id !== userId);

  await writeDb(data);

  return toPublicUser(user);
};

module.exports = {
  addFriend,
  getAllUsers,
  getFriends,
  getUserById,
  removeFriend,
  searchUsers
};
