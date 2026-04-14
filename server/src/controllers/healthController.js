const getHealth = (req, res) => {
  res.status(200).json({
    status: "працює",
    message: "API «Базової соціальної мережі» працює справно.",
    timestamp: new Date().toISOString(),
    gzipEnabled: true
  });
};

module.exports = {
  getHealth
};
