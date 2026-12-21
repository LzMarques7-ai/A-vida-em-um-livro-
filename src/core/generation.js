import { createAttributes } from "./attributes.js";
import { createPersonality } from "./personality.js";
import { ORIGINS } from "./constants.js";

function choose(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function createId() {
  return globalThis.crypto?.randomUUID?.()
    ?? `life-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createOrigin() {
  const origin = choose(ORIGINS);
  return {
    city: origin.city,
    state: origin.state,
    year: origin.year,
    family: origin.family,
    household: origin.household
  };
}

export function createLife(name) {
  const cleanName = String(name ?? "").trim();
  if (!cleanName || cleanName.length > 32) {
    throw new TypeError("O nome precisa ter entre 1 e 32 caracteres.");
  }

  const origin = createOrigin();
  const timestamp = new Date().toISOString();

  return {
    schemaVersion: 2,
    id: createId(),
    name: cleanName,
    birthYear: origin.year,
    currentYear: origin.year,
    age: 0,
    location: { city: origin.city, state: origin.state },
    family: origin.family,
    household: origin.household,
    attributes: createAttributes(),
    personality: createPersonality(),
    skills: [],
    knowledge: [],
    relationships: [],
    memories: [],
    chapter: 1,
    sceneIndex: 0,
    createdAt: timestamp,
    updatedAt: timestamp
  };
}
