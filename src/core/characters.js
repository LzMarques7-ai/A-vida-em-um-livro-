const FIRST_NAMES = ["Helena","Miguel","Clara","Arthur","Laura","Theo","Marina","Davi","Alice","Rafael","Lívia","Caio","Isabela","Enzo","Beatriz","Samuel","Cecília","Lucas","Manuela","Gabriel"];
const LAST_NAMES = ["Almeida","Ferreira","Costa","Oliveira","Ribeiro","Martins","Carvalho","Lima","Gomes","Barbosa","Rocha","Mendes"];
const pick = (items, random) => items[Math.floor(random() * items.length)];
const id = () => globalThis.crypto?.randomUUID?.() ?? `person-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;

export function createCharacter({ name, age, role, relationType = role, personality = {}, goals = [], random = Math.random }) {
  return {
    id: id(), name, age, role, relationType,
    personality: { warmth: 30 + Math.floor(random()*41), openness: 25 + Math.floor(random()*51), ambition: 20 + Math.floor(random()*61), ...personality },
    goals, memories: [], alive: true, status: "presente",
    bornYear: null, lastUpdatedYear: null
  };
}

export function generateFamily(birthYear, random = Math.random) {
  const surname = pick(LAST_NAMES, random);
  const make = (role, age, goal) => {
    const first = pick(FIRST_NAMES, random);
    return createCharacter({ name: `${first} ${surname}`, age, role, relationType: role, goals: [goal], random });
  };
  const parentA = make("mãe", 22 + Math.floor(random()*16), "oferecer estabilidade à família");
  const parentB = make("pai", 23 + Math.floor(random()*17), "construir um futuro melhor");
  const members = [parentA, parentB];
  if (random() > .35) members.push(make(random() > .5 ? "irmã" : "irmão", Math.floor(random()*8), "descobrir o próprio lugar no mundo"));
  for (const person of members) {
    person.bornYear = birthYear - person.age;
    person.lastUpdatedYear = birthYear;
  }
  return members;
}

export function advanceCharacters(characters, years = 1) {
  return characters.map(person => person.alive
    ? { ...person, age: Math.max(0, person.age + years), lastUpdatedYear: (person.lastUpdatedYear ?? 0) + years }
    : person);
}

export function addCharacterMemory(characters, characterId, memory) {
  return characters.map(person => person.id === characterId
    ? { ...person, memories: [...(person.memories ?? []), memory].slice(-40) }
    : person);
}
