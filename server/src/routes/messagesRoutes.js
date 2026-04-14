const express = require("express");

const messageController = require("../controllers/messageController");

const router = express.Router();

router.get("/dialog/:user1/:user2", messageController.getDialog);
router.post("/", messageController.createMessage);
router.get("/", messageController.getMessages);

module.exports = router;

