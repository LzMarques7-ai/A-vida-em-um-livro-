import { STORAGE_KEY } from "./constants.js";
import { createAttributes } from "./attributes.js";
import { createPersonality } from "./personality.js";

export function loadLife() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || ![1, 2].includes(parsed.schemaVersion)) return null;

    if (parsed.schemaVersion === 1) {
      const migrated = {
        ...parsed,
        schemaVersion: 2,
        attributes: createAttributes(parsed.attributes),
        personality: createPersonality(),
        skills: Array.isArray(parsed.skills) ? parsed.skills : [],
        knowledge: Array.isArray(parsed.knowledge) ? parsed.knowledge : [],
        relationships: Array.isArray(parsed.relationships) ? parsed.relationships : [],
        memories: Array.isArray(parsed.memories) ? parsed.memories : []
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }

    return parsed;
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
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    return false;
  }
}
