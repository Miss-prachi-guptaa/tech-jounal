/**
 * Catches any request that doesn't match a defined route.
 * Must be registered after all routes but before errorHandler.
 */
const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found - ${req.originalUrl}`));
};

export default notFound;
