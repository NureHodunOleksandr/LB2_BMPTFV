const express = require("express");

const postController = require("../controllers/postController");
const userController = require("../controllers/userController");

const router = express.Router();

router.get("/search", userController.searchUsers);
router.get("/:id/friends", userController.getFriends);
router.post("/:id/friends", userController.addFriend);
router.delete("/:id/friends/:friendId", userController.removeFriend);
router.get("/:id/posts", postController.getPostsByUser);
router.get("/:id", userController.getUserById);
router.get("/", userController.getUsers);

module.exports = router;

