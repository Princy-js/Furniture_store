// lib/errors.ts

/**
 * PURPOSE: Custom error types for better error handling
 * WHY: Know exactly what went wrong and handle it properly
 */

/**
 * Base API Error
 * WHEN: Any API call fails
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public originalError?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Network Error
 * WHEN: No internet or server is down
 */
export class NetworkError extends ApiError {
  constructor(message: string = 'Network connection failed') {
    super(message, 0);
    this.name = 'NetworkError';
  }
}

/**
 * Validation Error
 * WHEN: Invalid data passed to service
 */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

/**
 * Not Found Error
 * WHEN: Product/Category not found
 */
export class NotFoundError extends ApiError {
  constructor(resource: string, id?: number | string) {
    super(
      id ? `${resource} with id ${id} not found` : `${resource} not found`,
      404
    );
    this.name = 'NotFoundError';
  }
}