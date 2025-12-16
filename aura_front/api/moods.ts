import { apiFetch } from "./client";

export async function createMood(mood: string) {
  return apiFetch("/moods/", {
    method: "POST",
    body: JSON.stringify({ mood }),
  });
}