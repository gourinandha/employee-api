module.exports = (err, req, res, next) => {
  console.error(err.message);

  const status = err.name === "ValidationError" ? 400 : 500;

  res.status(status).json({
    success: false,
    message: status === 400 ? err.message : "Server error"
  });
};