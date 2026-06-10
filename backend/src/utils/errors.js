export class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const badRequest = (message, code = 'bad_request') =>
  new AppError(400, code, message);

export const notFound = (message = 'Resource not found') =>
  new AppError(404, 'not_found', message);

export const unprocessable = (message, code = 'unprocessable') =>
  new AppError(422, code, message);

export const unauthorized = (message = 'Unauthorized') =>
  new AppError(401, 'unauthorized', message);

export const badGateway = (message = 'Upstream service failed') =>
  new AppError(502, 'exercisedb_failed', message);
