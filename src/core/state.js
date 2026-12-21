import { applyAttributeEffects } from "./attributes.js";
import { applyPersonalityEffects } from "./personality.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createId() {
  return globalThis.crypto?.randomUUID?.()
    ?? `memory-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function applyChoice(life, choice) {
  if (!life || !choice || typeof choice.id !== "string" || typeof choice.label !== "string") {
    throw new TypeError("Não foi possível aplicar uma escolha inválida.");
  }

  const next = clone(life);
  const memory = {
    id: createId(),
    year: next.currentYear,
    age: next.age,
    title: choice.memory || choice.label,
    description: choice.consequence || "Uma escolha foi feita, e a vida seguiu seu curso.",
    choiceId: choice.id
  };

  next.attributes = applyAttributeEffects(next.attributes, choice.effects);
  next.personality = applyPersonalityEffects(
    next.personality ?? { traits: {}, development: {}, history: [] },
    choice.personalityEffects,
    memory
  );
  next.memories.push(memory);

  next.sceneIndex += 1;
  if (next.sceneIndex % 2 === 0) {
    next.age += 1;
    next.currentYear += 1;
    next.chapter += 1;
  }

  next.updatedAt = new Date().toISOString();
  return next;
}
