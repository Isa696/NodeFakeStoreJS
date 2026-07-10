export const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    error: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandlerMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Error interno del servidor";

  if (statusCode === 500) {
    console.error("Error interno:", err);
  }

  res.status(statusCode).json({ error: message });
};
