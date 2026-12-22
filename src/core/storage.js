import { STORAGE_KEY } from "./constants.js";
import { createAttributes } from "./attributes.js";
import { createPersonality } from "./personality.js";
import { createWorld } from "./world.js";
export const ARCHIVE_KEY = "a-vida-em-um-livro:archive:v1";

export function loadLife() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!parsed || ![1,2,3,4].includes(parsed.schemaVersion)) return null;
    if (parsed.schemaVersion < 3) {
      const migrated = { ...parsed, schemaVersion:3,
        attributes:createAttributes(parsed.attributes), personality:parsed.personality ?? createPersonality(),
        time:parsed.time ?? {month:0,day:1,elapsedDays:0}, world:parsed.world ?? createWorld({year:parsed.birthYear,city:parsed.location?.city??"Cidade não registrada",state:parsed.location?.state??""}),
        characters:Array.isArray(parsed.characters)?parsed.characters:[],
        relationships:Array.isArray(parsed.relationships)?parsed.relationships:[],
        events:Array.isArray(parsed.events)?parsed.events:[], status:parsed.status ?? "alive",
        biography:Array.isArray(parsed.biography)?parsed.biography:[] };
      localStorage.setItem(STORAGE_KEY,JSON.stringify(migrated));
      return migrated;
    }
    return parsed;
  } catch { return null; }
}
export function saveLife(life) {
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify(life)); return true; } catch { return false; }
}
export function deleteLife() {
  try { localStorage.removeItem(STORAGE_KEY); return true; } catch { return false; }
}
export function loadArchive() {
  try { const value=JSON.parse(localStorage.getItem(ARCHIVE_KEY) ?? "[]"); return Array.isArray(value)?value:[]; } catch { return []; }
}
export function saveArchive(archive) {
  try { localStorage.setItem(ARCHIVE_KEY,JSON.stringify(archive)); return true; } catch { return false; }
}
