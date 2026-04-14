const cors = require("cors");

const corsMiddleware = (app) => {
  app.use(
    cors({
      origin: true,
      credentials: false
    })
  );
};

module.exports = corsMiddleware;

