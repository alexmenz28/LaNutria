export function deleteCookie(name: string, options?: { domain?: string; secure?: boolean }) {
  let cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  if (options?.domain) {
    cookie += ` domain=${options.domain};`;
  }
  if (options?.secure) {
    cookie += " secure;";
  }
  document.cookie = cookie;
}
