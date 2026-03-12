// Secure session-based authentication utilities
// Replaces the insecure localStorage-based auth

import { deleteCookie } from "./utils/cookies";

export interface AuthSession {
  authenticated: boolean;

  hasSuperuserAccess?: boolean; // Derived from SuperuserAccess table (not stored in User)
}

// Check if user is authenticated via secure session
export async function getAuthSession(): Promise<AuthSession> {
  try {
    // Call the web app's internal API that includes organization data
    const sessionResponse = await fetch("/api/auth/session-with-orgs", {
      method: "GET",
      credentials: "include", // Include httpOnly cookies
    });

    if (sessionResponse.ok) {
      const sessionData = await sessionResponse.json();
      return {
        authenticated: sessionData.authenticated,
        hasSuperuserAccess: sessionData.hasSuperuserAccess,
      };
    }

    return { authenticated: false };
  } catch (error) {
    console.error("Failed to check auth session:", error);
    return { authenticated: false };
  }
}

// Exchange Auth0 callback code for secure session
export async function exchangeCodeForSession(
  code: string,
  state: string
): Promise<{
  success: boolean;
//   user?: Profile;
  error?: string;
}> {
  try {
    // Verify state matches what we stored
    const storedState = sessionStorage.getItem("auth0_state");
    if (state !== storedState) {
      throw new Error("Invalid state parameter");
    }

    const response = await fetch("/api/auth/callback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ code, state }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Authentication failed");
    }

    // Clear state from session storage
    sessionStorage.removeItem("auth0_state");

    return {
      success: true,
    //   user: data.user,
    };
  } catch (error) {
    console.error("Token exchange error:", error);
    // Clear state on error
    sessionStorage.removeItem("auth0_state");

    return {
      success: false,
      error: error instanceof Error ? error.message : "Authentication failed",
    };
  }
}

// Logout user by clearing secure session
export async function logout(): Promise<{ success: boolean }> {
  try {
    const cookieNames = ["session-token", "auth0-access-token", "refresh-token"];
    const hostname = window.location.hostname;
    for (const name of cookieNames) {
      deleteCookie(name);
      deleteCookie(name, { secure: true });
      deleteCookie(name, { domain: hostname });
      deleteCookie(name, { domain: hostname, secure: true });
    }

    // Clear server-side session
    await fetch("/api/auth/session", {
      method: "DELETE",
      credentials: "include",
    });

    // Clear any remaining client-side state
    sessionStorage.removeItem("auth0_state");
    localStorage.clear();

    // Get Auth0 logout URL
    const logoutResponse = await fetch("/api/auth/logout-url");
    if (logoutResponse.ok) {
      const logoutData = await logoutResponse.json();
      // Redirect to Auth0 logout to complete the logout process
      window.location.href = logoutData.logoutUrl;
    } else {
      // Fallback: just reload the page
      window.location.reload();
    }

    return { success: true };
  } catch (error) {
    console.error("Logout error:", error);
    // Even if logout fails, clear client-side state and reload
    sessionStorage.removeItem("auth0_state");
    window.location.reload();
    return { success: false };
  }
}

// Get Auth0 login URL (unchanged, still secure)
export async function getAuth0LoginUrlFromAPI(): Promise<string> {
  try {
    const response = await fetch("/api/auth/login-url");
    if (!response.ok) {
      throw new Error("Failed to get login URL");
    }
    const data = await response.json();

    // Store state for CSRF protection
    if (typeof window !== "undefined" && data.state) {
      sessionStorage.setItem("auth0_state", data.state);
    }

    return data.loginUrl;
  } catch (error) {
    console.error("Error getting login URL:", error);
    // Fallback to a basic URL structure
    return "/api/auth/login-url";
  }
}

// Check if user is authenticated (simple boolean check)
export async function isAuthenticated(): Promise<boolean> {
  const session = await getAuthSession();
  return session.authenticated;
}

// // Get current user info if authenticated
// export async function getCurrentUser(): Promise<Profile | null> {
//   const session = await getAuthSession();
//   return session.user || null;
// }
