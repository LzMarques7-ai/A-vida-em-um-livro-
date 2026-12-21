import { applyAttributeEffects } from "./attributes.js";
import { applyPersonalityEffects } from "./personality.js";
import { practiceSkill } from "./skills.js";
import { addKnowledge, createKnowledge } from "./knowledge.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createId(prefix = "entry") {
  return globalThis.crypto?.randomUUID?.()
    ?? `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function applyChoice(life, choice, random = Math.random) {
  if (!life || !choice || typeof choice.id !== "string" || typeof choice.label !== "string") {
    throw new TypeError("Não foi possível aplicar uma escolha inválida.");
  }

  const next = clone(life);
  const memory = {
    id: createId("memory"),
    year: next.currentYear,
    age: next.age,
    title: choice.memory || choice.label,
    description: choice.consequence || "Uma escolha foi feita, e a vida seguiu seu curso.",
    choiceId: choice.id
  };
  const date = new Date().toISOString();

  next.attributes = applyAttributeEffects(next.attributes, choice.effects);
  next.personality = applyPersonalityEffects(
    next.personality ?? { traits: {}, development: {}, history: [] },
    choice.personalityEffects,
    memory
  );

  for (const activity of choice.practice ?? []) {
    next.skills = practiceSkill(next.skills ?? [], activity, date, random);
  }

  for (const item of choice.knowledgeGains ?? []) {
    const entry = createKnowledge({
      ...item,
      source: item.source ?? "experiência",
      acquiredAt: date
    });
    next.knowledge = addKnowledge(next.knowledge ?? [], entry);
  }

  next.memories.push(memory);
  next.sceneIndex += 1;
  if (next.sceneIndex % 2 === 0) {
    next.age += 1;
    next.currentYear += 1;
    next.chapter += 1;
  }

  next.updatedAt = date;
  return next;
}
