const express = require("express");

const postController = require("../controllers/postController");

const router = express.Router();

router.get("/search", postController.searchPosts);
router.post("/", postController.createPost);
router.post("/:id/comments", postController.addComment);
router.get("/:id", postController.getPostById);
router.get("/", postController.getPosts);

module.exports = router;

