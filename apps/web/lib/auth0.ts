// Auth0 configuration and utilities for Regular Web Application
// Server-side environment variables (no NEXT_PUBLIC_ prefix)
function getServerSideAuth0Config() {
  return {
    domain: process.env.AUTH0_DOMAIN,
    clientId: process.env.AUTH0_CLIENT_ID,
    audience: process.env.AUTH0_AUDIENCE,
  };
}

// Server-side function to generate Auth0 login URL
export function getAuth0LoginUrl(baseUrl: string, state?: string): string {
  const config = getServerSideAuth0Config();

  const redirectBaseUrl = baseUrl;

  const params = new URLSearchParams({
    response_type: "code",
    client_id: config.clientId!,
    redirect_uri: `${redirectBaseUrl}/callback`,
    scope: "openid profile email",
    prompt: "login",
  });

  if (state) {
    params.append("state", state);
  }

  if (config.audience) {
    params.append("audience", config.audience);
  }

  return `https://${config.domain}/authorize?${params.toString()}`;
}

export function getAuth0LogoutUrl(baseUrl: string): string {
  const config = getServerSideAuth0Config();
  const returnUrl = baseUrl;

  const params = new URLSearchParams({
    client_id: config.clientId!,
    returnTo: returnUrl,
    federated: "true",
    prompt: "logout",
    logout_hint: "force_logout",
  });

  return `https://${config.domain}/v2/logout?${params.toString()}`;
}
