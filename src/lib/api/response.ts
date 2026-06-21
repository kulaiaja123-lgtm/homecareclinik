import { NextResponse } from "next/server";

/**
 * Standardized API response helpers
 */
export const apiResponse = {
  success(data: unknown, status = 200) {
    return NextResponse.json(
      {
        success: true,
        data,
        meta: { timestamp: new Date().toISOString() },
      },
      { status }
    );
  },

  error(code: string, message: string, status = 500, details?: unknown) {
    return NextResponse.json(
      {
        success: false,
        error: { code, message, details },
        meta: { timestamp: new Date().toISOString() },
      },
      { status }
    );
  },

  validationError(issues: unknown[]) {
    return apiResponse.error("VALIDATION_ERROR", "Validation failed", 400, { issues });
  },

  tooManyRequests(retryAfter?: number) {
    const response = apiResponse.error(
      "RATE_LIMIT_EXCEEDED",
      "Too many requests",
      429,
      { retryAfter }
    );
    if (retryAfter) {
      response.headers.set("Retry-After", String(retryAfter));
    }
    return response;
  },

  serverError(error: unknown) {
    const message = error instanceof Error ? error.message : "An unexpected error occurred";
    return apiResponse.error("INTERNAL_ERROR", message, 500);
  },
};
