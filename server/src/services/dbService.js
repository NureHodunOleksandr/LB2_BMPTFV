const fs = require("fs/promises");
const path = require("path");

const dbPath = path.join(__dirname, "..", "data", "db.json");

let writeQueue = Promise.resolve();

const readDb = async () => {
  const raw = await fs.readFile(dbPath, "utf-8");
  return JSON.parse(raw);
};

const writeDb = async (data) => {
  const payload = JSON.stringify(data, null, 2);
  writeQueue = writeQueue.then(() => fs.writeFile(dbPath, payload, "utf-8"));
  return writeQueue;
};

const getNextId = (items) =>
  items.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

const getNextCommentId = (posts) => {
  const comments = posts.flatMap((post) => post.comments || []);
  return comments.reduce((maxId, comment) => Math.max(maxId, Number(comment.id) || 0), 0) + 1;
};

module.exports = {
  getNextCommentId,
  getNextId,
  readDb,
  writeDb
};

