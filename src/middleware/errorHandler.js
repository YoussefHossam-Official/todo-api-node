// 404 handler
export const notFound = (req, res, next) => {
  res.status(404).json({ success: false, message: `Not Found - ${req.originalUrl}` });
};

// Error handler
export const errorHandler = (err, req, res, next) => {
  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  const message = err.message || 'Server Error';
  res.status(status).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
  });
};
