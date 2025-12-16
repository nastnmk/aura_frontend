import { apiFetch, setAccessToken } from "./client";

export async function register(data: {
  name: string;
  login: string;
  email: string;
  password: string;
}) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function login(data: { email: string; password: string }) {
  const res = await apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
  setAccessToken(res.access_token);
  return res;
}

export async function me() {
  return apiFetch("/me");
}

export async function logout() {
  await apiFetch("/auth/logout", { method: "POST" });
  setAccessToken(null);
}
