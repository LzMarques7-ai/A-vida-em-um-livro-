import { STORAGE_KEY } from "./constants.js";

export function loadLife() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.schemaVersion === 1 ? parsed : null;
  } catch {
    return null;
  }
}

export function saveLife(life) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(life));
    return true;
  } catch {
    return false;
  }
}

export function deleteLife() {
  localStorage.removeItem(STORAGE_KEY);
}
