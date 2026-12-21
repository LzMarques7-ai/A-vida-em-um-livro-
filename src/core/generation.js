import { INITIAL_ATTRIBUTES, ORIGINS } from "./constants.js";

function choose(items) {
  return items[Math.floor(Math.random() * items.length)];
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
  const origin = createOrigin();
  return {
    schemaVersion: 1,
    id: crypto.randomUUID(),
    name,
    birthYear: origin.year,
    currentYear: origin.year,
    age: 0,
    location: { city: origin.city, state: origin.state },
    family: origin.family,
    household: origin.household,
    attributes: { ...INITIAL_ATTRIBUTES },
    relationships: [],
    memories: [],
    chapter: 1,
    sceneIndex: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}
