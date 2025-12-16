const API_URL = import.meta.env.VITE_API_URL;

let accessToken: string | null = localStorage.getItem("access_token");

export function setAccessToken(token: string | null) {
  accessToken = token;
  if (token) localStorage.setItem("access_token", token);
  else localStorage.removeItem("access_token");
}

async function refreshAccessToken() {
  const res = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include", // ВОТ ГДЕ КУКИ
  });
  if (!res.ok) throw new Error("refresh failed");

  const data = await res.json();
  setAccessToken(data.access_token);
  return data.access_token;
}

export async function apiFetch(
  path: string,
  options: RequestInit = {},
  retry = true
) {
  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");

  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    credentials: "include", // для куки
  });

  if (res.status === 401 && retry) {
    await refreshAccessToken();
    return apiFetch(path, options, false);
  }

  if (!res.ok) throw res;
  if (res.status === 204) return null;
  return res.json();
}
