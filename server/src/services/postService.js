const ApiError = require("../utils/ApiError");
const { parseId, requireText } = require("../utils/validation");
const { getNextCommentId, getNextId, readDb, writeDb } = require("./dbService");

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

const enrichPost = (post, users) => ({
  id: post.id,
  authorId: post.authorId,
  content: post.content,
  createdAt: post.createdAt,
  likesCount: post.likesCount || 0,
  commentsCount: (post.comments || []).length,
  author: getUserSummary(users, post.authorId),
  comments: (post.comments || []).map((comment) => ({
    ...comment,
    author: getUserSummary(users, comment.authorId)
  }))
});

const sortPostsDesc = (posts) =>
  [...posts].sort((first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime());

const requireUser = (users, userId) => {
  const user = users.find((entry) => entry.id === userId);
  if (!user) {
    throw new ApiError(404, "Користувача не знайдено.");
  }

  return user;
};

const requirePost = (posts, postId) => {
  const post = posts.find((entry) => entry.id === postId);
  if (!post) {
    throw new ApiError(404, "Допис не знайдено.");
  }

  return post;
};

const getAllPosts = async () => {
  const data = await readDb();
  return sortPostsDesc(data.posts).map((post) => enrichPost(post, data.users));
};

const getPostById = async (id) => {
  const postId = parseId(id, "post id");
  const data = await readDb();
  const post = requirePost(data.posts, postId);
  return enrichPost(post, data.users);
};

const getPostsByUser = async (userIdValue) => {
  const userId = parseId(userIdValue, "user id");
  const data = await readDb();

  requireUser(data.users, userId);

  return sortPostsDesc(data.posts.filter((post) => post.authorId === userId)).map((post) =>
    enrichPost(post, data.users)
  );
};

const createPost = async ({ authorId, content }) => {
  const parsedAuthorId = parseId(authorId, "author id");
  const safeContent = requireText(content, "Post content");

  const data = await readDb();
  requireUser(data.users, parsedAuthorId);

  const post = {
    id: getNextId(data.posts),
    authorId: parsedAuthorId,
    content: safeContent,
    createdAt: new Date().toISOString(),
    likesCount: 0,
    comments: []
  };

  data.posts.push(post);
  await writeDb(data);

  return enrichPost(post, data.users);
};

const addComment = async (postIdValue, { authorId, content }) => {
  const postId = parseId(postIdValue, "post id");
  const parsedAuthorId = parseId(authorId, "author id");
  const safeContent = requireText(content, "Comment content");

  const data = await readDb();
  requireUser(data.users, parsedAuthorId);
  const post = requirePost(data.posts, postId);

  const comment = {
    id: getNextCommentId(data.posts),
    postId,
    authorId: parsedAuthorId,
    content: safeContent,
    createdAt: new Date().toISOString()
  };

  post.comments = [...(post.comments || []), comment];
  await writeDb(data);

  return enrichPost(post, data.users);
};

const searchPosts = async (query) => {
  const normalizedQuery = String(query).trim().toLowerCase();
  const posts = await getAllPosts();

  if (!normalizedQuery) {
    return posts;
  }

  return posts.filter((post) => post.content.toLowerCase().includes(normalizedQuery));
};

module.exports = {
  addComment,
  createPost,
  getAllPosts,
  getPostById,
  getPostsByUser,
  searchPosts
};
