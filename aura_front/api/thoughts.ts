import { apiFetch } from "./client";

export async function createStage1(user_capture: string) {
  return apiFetch("/thoughts/", {
    method: "POST",
    body: JSON.stringify({ user_capture }),
  });
}

export async function createStage2(thoughtId: number, user_capture: string) {
  return apiFetch(`/thoughts/${thoughtId}/stage_2`, {
    method: "POST",
    body: JSON.stringify({ user_capture }),
  });
}

export async function createStage3(thoughtId: number, user_capture: string) {
  return apiFetch(`/thoughts/${thoughtId}/stage_3`, {
    method: "POST",
    body: JSON.stringify({ user_capture }),
  });
}

export async function getStage4(thoughtId: number) {
  return apiFetch(`/thoughts/${thoughtId}/stage_4`, {
    method: "GET",
  });
}


export async function getDiaryByDate(dateISO: string) {
  return apiFetch(`/thoughts/diary?date=${encodeURIComponent(dateISO)}`, {
    method: "GET",
  });
}
