const notFound = (req, res) =>
  res.status(404).json({ message: `Ruta no encontrada: ${req.originalUrl}` });

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    message: status === 500 ? 'Error interno del servidor' : err.message,
  });
};

module.exports = { notFound, errorHandler };
