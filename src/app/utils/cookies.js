export function setCookie(name, value, options = {}) {
  const { days = 7, path = "/", secure = true, sameSite = "Strict" } = options;

  let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  const expires = new Date();
  expires.setDate(expires.getDate() + days);
  cookie += `; expires=${expires.toUTCString()}`;
  cookie += `; path=${path}`;
  if (secure) cookie += "; Secure";
  if (sameSite) cookie += `; SameSite=${sameSite}`;

  document.cookie = cookie;
}

export function getCookie(name) {
  const decoded = decodeURIComponent(document.cookie);
  const cookies = decoded.split("; ");
  for (let cookie of cookies) {
    const [key, value] = cookie.split("=");
    if (key === name) return value;
  }
  return null;
}

export function removeCookie(name, path = "/") {
  document.cookie = `${encodeURIComponent(
    name
  )}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}`;
}
