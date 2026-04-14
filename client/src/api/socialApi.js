import { request } from "./http";

export const socialApi = {
  getHealth: () => request("/api/health"),
  getUsers: () => request("/api/users"),
  getUser: (id) => request(`/api/users/${id}`),
  getUserFriends: (id) => request(`/api/users/${id}/friends`),
  searchUsers: (query) => request(`/api/users/search?q=${encodeURIComponent(query)}`),
  addFriend: (id, friendId) =>
    request(`/api/users/${id}/friends`, {
      method: "POST",
      body: { friendId }
    }),
  removeFriend: (id, friendId) =>
    request(`/api/users/${id}/friends/${friendId}`, {
      method: "DELETE"
    }),
  getPosts: () => request("/api/posts"),
  getPost: (id) => request(`/api/posts/${id}`),
  getPostsByUser: (id) => request(`/api/users/${id}/posts`),
  searchPosts: (query) => request(`/api/posts/search?q=${encodeURIComponent(query)}`),
  createPost: (payload) =>
    request("/api/posts", {
      method: "POST",
      body: payload
    }),
  addComment: (postId, payload) =>
    request(`/api/posts/${postId}/comments`, {
      method: "POST",
      body: payload
    }),
  getMessages: (userId) =>
    request(userId ? `/api/messages?userId=${encodeURIComponent(userId)}` : "/api/messages"),
  getDialog: (user1, user2) => request(`/api/messages/dialog/${user1}/${user2}`),
  sendMessage: (payload) =>
    request("/api/messages", {
      method: "POST",
      body: payload
    })
};

