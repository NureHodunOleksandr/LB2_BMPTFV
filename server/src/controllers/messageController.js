const asyncHandler = require("../utils/asyncHandler");
const messageService = require("../services/messageService");

const getMessages = asyncHandler(async (req, res) => {
  const messages = await messageService.getMessages(req.query.userId);
  res.status(200).json(messages);
});

const getDialog = asyncHandler(async (req, res) => {
  const dialog = await messageService.getDialog(req.params.user1, req.params.user2);
  res.status(200).json(dialog);
});

const createMessage = asyncHandler(async (req, res) => {
  const message = await messageService.createMessage(req.body);
  res.status(201).json(message);
});

module.exports = {
  createMessage,
  getDialog,
  getMessages
};

