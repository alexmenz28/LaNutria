/**
 * Utility functions for handling and sanitizing errors before displaying to users
 */

export interface SanitizedError {
  message: string;
  isUserFriendly: boolean;
}

/**
 * Sensitive patterns that should never be shown to users
 */
const SENSITIVE_PATTERNS = [
  /prisma/i,
  /database/i,
  /sql/i,
  /connection/i,
  /dist\/src/i,
  /node_modules/i,
  /\.js:/i,
  /\.ts:/i,
  /at.*\(/i,
  /error.*invocation/i,
  /invalid.*invocation/i,
  /stack trace/i,
];

/**
 * Generic user-friendly messages for different error types
 */
const GENERIC_MESSAGES = {
  database: "A database error occurred. Please try again later.",
  network: "Network error. Please check your connection and try again.",
  validation: "Please check your input and try again.",
  permission: "You don't have permission to perform this action.",
  notFound: "The requested resource was not found.",
  conflict: "This action conflicts with existing data.",
  server: "A server error occurred. Please try again later.",
  default: "An unexpected error occurred. Please try again later.",
};

/**
 * Sanitizes error messages to prevent sensitive information exposure
 */
export function sanitizeError(error: unknown): SanitizedError {
  let message = "An unexpected error occurred.";

  if (error instanceof Error) {
    message = error.message;
  } else if (typeof error === "string") {
    message = error;
  }

  // Check if message contains sensitive information
  const hasSensitiveInfo = SENSITIVE_PATTERNS.some((pattern) => pattern.test(message));

  if (hasSensitiveInfo) {
    // Return generic message based on error type
    if (/database|prisma|sql/i.test(message)) {
      return {
        message: GENERIC_MESSAGES.database,
        isUserFriendly: false,
      };
    }

    if (/network|connection|fetch/i.test(message)) {
      return {
        message: GENERIC_MESSAGES.network,
        isUserFriendly: false,
      };
    }

    if (/permission|unauthorized|forbidden/i.test(message)) {
      return {
        message: GENERIC_MESSAGES.permission,
        isUserFriendly: false,
      };
    }

    if (/not found/i.test(message)) {
      return {
        message: GENERIC_MESSAGES.notFound,
        isUserFriendly: false,
      };
    }

    if (/conflict|duplicate|already exists/i.test(message)) {
      return {
        message: GENERIC_MESSAGES.conflict,
        isUserFriendly: false,
      };
    }

    return {
      message: GENERIC_MESSAGES.default,
      isUserFriendly: false,
    };
  }

  // No sensitive info detected — pass through the actual message
  return {
    message,
    isUserFriendly: true,
  };
}

/**
 * Helper to get a sanitized error message for toasts
 */
export function getErrorMessage(error: unknown): string {
  return sanitizeError(error).message;
}

/**
 * Helper to determine if an error should be logged for debugging
 */
export function shouldLogError(error: unknown): boolean {
  const sanitized = sanitizeError(error);
  return !sanitized.isUserFriendly;
}