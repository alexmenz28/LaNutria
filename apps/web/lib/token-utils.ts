// Simple token utilities for redirecting to login

/**
 * Check if a response indicates token expiration
 */
export function isTokenExpired(response: Response): boolean {
  return response.status === 401;
}

/**
 * Handle token expiration by redirecting to login
 */
export function handleTokenExpiration(message?: string): void {
  // Store the message in sessionStorage so the timeout screen can show it
  if (message) {
    sessionStorage.setItem("token_timeout_message", message);
  }

  // Redirect to home page (which will show the timeout screen)
  window.location.href = "/";
}

/**
 * Get stored timeout message and clear it
 */
export function getAndClearTimeoutMessage(): string | null {
  const message = sessionStorage.getItem("token_timeout_message");
  if (message) {
    sessionStorage.removeItem("token_timeout_message");
  }
  return message;
}

let isRedirecting = false;

/**
 * Simple function to redirect to login.
 * Guarded to prevent multiple simultaneous redirects (e.g. parallel 401s).
 */
export function redirectToLogin(message?: string): void {
  if (isRedirecting) return;
  isRedirecting = true;
  handleTokenExpiration(message || "Please log in again to continue.");
}
