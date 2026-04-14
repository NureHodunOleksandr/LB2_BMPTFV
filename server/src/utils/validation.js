const ApiError = require("./ApiError");

const labelMap = {
  id: "ідентифікатор",
  "user id": "ідентифікатор користувача",
  "friend id": "ідентифікатор друга",
  "post id": "ідентифікатор допису",
  "author id": "ідентифікатор автора",
  "sender id": "ідентифікатор відправника",
  "receiver id": "ідентифікатор отримувача",
  "Post content": "Текст допису",
  "Comment content": "Текст коментаря",
  "Message text": "Текст повідомлення"
};

const localizeLabel = (label) => labelMap[label] || label;

const parseId = (value, label = "id") => {
  const parsedValue = Number(value);

  if (!Number.isInteger(parsedValue) || parsedValue <= 0) {
    throw new ApiError(400, `Некоректний ${localizeLabel(label)}.`);
  }

  return parsedValue;
};

const requireText = (value, label) => {
  if (typeof value !== "string" || !value.trim()) {
    throw new ApiError(400, `${localizeLabel(label)} не може бути порожнім.`);
  }

  return value.trim();
};

module.exports = {
  parseId,
  requireText
};
