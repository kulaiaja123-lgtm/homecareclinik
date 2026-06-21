/**
 * Custom error class hierarchy for API layer
 */
export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 500,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(public issues: Array<{ field: string; message: string }>) {
    super("VALIDATION_ERROR", "Validation failed", 400, { issues });
    this.name = "ValidationError";
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id?: string) {
    super("NOT_FOUND", `${resource}${id ? ` with ID ${id}` : ""} not found`, 404);
    this.name = "NotFoundError";
  }
}

export class ConflictError extends AppError {
  constructor(resource: string, field: string) {
    super("CONFLICT", `${resource} with this ${field} already exists`, 409);
    this.name = "ConflictError";
  }
}

export class TooManyRequestsError extends AppError {
  constructor(retryAfter: number) {
    super("RATE_LIMIT_EXCEEDED", "Too many requests", 429, { retryAfter });
    this.name = "TooManyRequestsError";
  }
}
