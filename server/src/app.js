const express = require("express");

const healthController = require("./controllers/healthController");
const errorHandler = require("./middleware/errorHandler");
const jsonMiddleware = require("./middleware/jsonMiddleware");
const compressionMiddleware = require("./middleware/compressionMiddleware");
const corsMiddleware = require("./middleware/corsMiddleware");
const notFoundMiddleware = require("./middleware/notFoundMiddleware");
const messagesRoutes = require("./routes/messagesRoutes");
const postsRoutes = require("./routes/postsRoutes");
const usersRoutes = require("./routes/usersRoutes");

const app = express();

compressionMiddleware(app);
corsMiddleware(app);
jsonMiddleware(app);

app.get("/api/health", healthController.getHealth);
app.use("/api/users", usersRoutes);
app.use("/api/posts", postsRoutes);
app.use("/api/messages", messagesRoutes);

app.use(notFoundMiddleware);
app.use(errorHandler);

module.exports = app;

