const compression = require("compression");

const compressionMiddleware = (app) => {
  app.use(compression());
};

module.exports = compressionMiddleware;

