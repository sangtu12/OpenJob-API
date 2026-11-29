export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
  }
}

export class InvariantError extends AppError {
  constructor(message) { super(message, 400); }
}
export class AuthenticationError extends AppError {
  constructor(message) { super(message, 401); }
}
export class AuthorizationError extends AppError {
  constructor(message) { super(message, 403); }
}
export class NotFoundError extends AppError {
  constructor(message) { super(message, 404); }
}
export class ConflictError extends AppError {
  constructor(message) { super(message, 409); }
}
