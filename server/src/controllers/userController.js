const asyncHandler = require("../utils/asyncHandler");
const userService = require("../services/userService");

const getUsers = asyncHandler(async (req, res) => {
  const users = await userService.getAllUsers();
  res.status(200).json(users);
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  res.status(200).json(user);
});

const getFriends = asyncHandler(async (req, res) => {
  const friends = await userService.getFriends(req.params.id);
  res.status(200).json(friends);
});

const addFriend = asyncHandler(async (req, res) => {
  const updated = await userService.addFriend(req.params.id, req.body.friendId);
  res.status(200).json(updated);
});

const removeFriend = asyncHandler(async (req, res) => {
  const updated = await userService.removeFriend(req.params.id, req.params.friendId);
  res.status(200).json(updated);
});

const searchUsers = asyncHandler(async (req, res) => {
  const users = await userService.searchUsers(req.query.q || "");
  res.status(200).json(users);
});

module.exports = {
  addFriend,
  getFriends,
  getUserById,
  getUsers,
  removeFriend,
  searchUsers
};

