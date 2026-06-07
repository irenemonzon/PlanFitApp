import { AppError } from '../utils/errors.js';

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: err.code, message: err.message });
  }

  console.error(err);
  res.status(500).json({ error: 'internal_error', message: 'An unexpected error occurred' });
}
