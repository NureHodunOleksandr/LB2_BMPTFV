const express = require("express");

const jsonMiddleware = (app) => {
  app.use(express.json());
};

module.exports = jsonMiddleware;

