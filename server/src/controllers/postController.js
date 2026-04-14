const asyncHandler = require("../utils/asyncHandler");
const postService = require("../services/postService");

const getPosts = asyncHandler(async (req, res) => {
  const posts = await postService.getAllPosts();
  res.status(200).json(posts);
});

const getPostById = asyncHandler(async (req, res) => {
  const post = await postService.getPostById(req.params.id);
  res.status(200).json(post);
});

const getPostsByUser = asyncHandler(async (req, res) => {
  const posts = await postService.getPostsByUser(req.params.id);
  res.status(200).json(posts);
});

const createPost = asyncHandler(async (req, res) => {
  const post = await postService.createPost(req.body);
  res.status(201).json(post);
});

const addComment = asyncHandler(async (req, res) => {
  const post = await postService.addComment(req.params.id, req.body);
  res.status(201).json(post);
});

const searchPosts = asyncHandler(async (req, res) => {
  const posts = await postService.searchPosts(req.query.q || "");
  res.status(200).json(posts);
});

module.exports = {
  addComment,
  createPost,
  getPostById,
  getPosts,
  getPostsByUser,
  searchPosts
};

