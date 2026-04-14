const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Basic Social Network API is running on port ${PORT}`);
});

