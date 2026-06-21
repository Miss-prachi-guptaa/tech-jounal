/**
 * Wraps an async route handler and forwards any errors to Express's
 * error-handling middleware, so we don't repeat try/catch in every controller.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
