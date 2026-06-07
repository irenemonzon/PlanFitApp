import { badRequest } from '../utils/errors.js';

export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      throw badRequest(result.error.issues.map((i) => i.message).join('; '), 'validation_error');
    }
    req.body = result.data;
    next();
  };
}

export function validateQuery(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      throw badRequest(result.error.issues.map((i) => i.message).join('; '), 'validation_error');
    }
    req.query = result.data;
    next();
  };
}
