// 404 handler
function notFound(req, res) {
  res.status(404).json({ error: 'Not found', path: req.originalUrl });
}

// Generic error handler
function errorHandler(err, _req, res) {
  console.error(err); // allowed by eslint rule configuration
  res.status(500).json({ error: 'Internal Server Error' });
}

module.exports = { notFound, errorHandler };
