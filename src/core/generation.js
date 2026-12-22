import { createAttributes } from "./attributes.js";
import { createPersonality } from "./personality.js";
import { ORIGINS } from "./constants.js";
import { generateFamily } from "./characters.js";
import { createRelationship } from "./relationships.js";
import { createWorld } from "./world.js";

function choose(items, random = Math.random) { return items[Math.floor(random() * items.length)]; }
function createId() { return globalThis.crypto?.randomUUID?.() ?? `life-${Date.now()}-${Math.random().toString(36).slice(2,10)}`; }

export function createOrigin(random = Math.random) {
  const origin = choose(ORIGINS, random);
  return { city: origin.city, state: origin.state, year: origin.year, family: origin.family, household: origin.household };
}

export function createLife(name, random = Math.random) {
  const cleanName = String(name ?? "").trim();
  if (!cleanName || cleanName.length > 32) throw new TypeError("O nome precisa ter entre 1 e 32 caracteres.");
  const origin = createOrigin(random);
  const timestamp = new Date().toISOString();
  const characters = generateFamily(origin.year, random);
  const relationships = characters.map(person => createRelationship(person.id, person.role, 55 + Math.floor(random()*21)));
  return {
    schemaVersion: 3, id: createId(), name: cleanName,
    birthYear: origin.year, currentYear: origin.year, age: 0,
    time: { month: 0, day: 1, elapsedDays: 0 },
    location: { city: origin.city, state: origin.state },
    family: origin.family, household: origin.household,
    world: createWorld(origin, random),
    characters, relationships,
    attributes: createAttributes({}, random), personality: createPersonality(random),
    skills: [], knowledge: [], memories: [], events: [],
    chapter: 1, sceneIndex: 0, status: "alive", ending: null,
    biography: [], createdAt: timestamp, updatedAt: timestamp
  };
}
