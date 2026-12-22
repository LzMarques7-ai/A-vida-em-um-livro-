import { applyAttributeEffects } from "./attributes.js";
import { applyPersonalityEffects } from "./personality.js";
import { practiceSkill } from "./skills.js";
import { addKnowledge, createKnowledge } from "./knowledge.js";
import { changeRelationship } from "./relationships.js";
import { advanceCharacters } from "./characters.js";
import { advanceTime } from "./time.js";
import { advanceWorld } from "./world.js";
import { trainPower } from "./universe.js";
import { rollLifeEvent, resolveEvent } from "./events.js";
import { advanceSimulation } from "./simulation.js";

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function createId(prefix = "entry") {
  return globalThis.crypto?.randomUUID?.() ?? `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2,10)}`;
}

export function applyChoice(life, choice, random = Math.random) {
  if (!life || life.status === "ended" || !choice || typeof choice.id !== "string" || typeof choice.label !== "string") {
    throw new TypeError("Não foi possível aplicar uma escolha inválida ou a uma vida encerrada.");
  }
  const next = clone(life);
  next.story = next.story ?? { milestonesSeen: [], flags: {}, history: [] };
  next.story.milestonesSeen = next.story.milestonesSeen ?? [];
  next.story.flags = next.story.flags ?? {};
  next.story.history = next.story.history ?? [];
  const memory = {
    id: createId("memory"), year: next.currentYear, age: next.age,
    title: choice.memory || choice.label,
    description: choice.consequence || "Uma escolha foi feita, e a vida seguiu seu curso.",
    choiceId: choice.id, category: choice.category ?? "experiência"
  };
  const date = new Date().toISOString();
  next.attributes = applyAttributeEffects(next.attributes, choice.effects);
  if (choice.eventResolution && next.pendingEvent) {
    next.events = [...(next.events ?? []), { ...resolveEvent(next.pendingEvent, choice.id), year: next.currentYear, age: next.age }].slice(-100);
    next.pendingEvent = null;
  }
  if(choice.powerTraining){const result=trainPower(next.power,random);next.power=result.power;next.identity={...next.identity,power:result.power};next.events=[...(next.events??[]),{year:next.currentYear,age:next.age,type:"poder",text:result.reason,ability:result.unlocked?.name??null}].slice(-100);memory.description += " "+result.reason;}
  next.personality = applyPersonalityEffects(next.personality, choice.personalityEffects, memory);
  for (const activity of choice.practice ?? []) next.skills = practiceSkill(next.skills, activity, date, random);
  for (const item of choice.knowledgeGains ?? []) {
    next.knowledge = addKnowledge(next.knowledge, createKnowledge({ ...item, source: item.source ?? "experiência", acquiredAt: date }));
  }
  for (const relation of choice.relationshipEffects ?? []) {
    next.relationships = changeRelationship(next.relationships, relation.characterId, relation.effects, memory);
  }
  if (choice.careerEffects) {
    next.career = { status:"sem profissão", experience:0, ...(next.career??{}), ...choice.careerEffects };
  }
  if (choice.economyEffects) {
    next.economy = { balance:0, income:0, expenses:0, debt:0, history:[], ...(next.economy??{}) };
    for (const key of ["balance","income","expenses","debt"]) if (choice.economyEffects[key] !== undefined) next.economy[key] = Math.max(0, (next.economy[key]??0) + choice.economyEffects[key]);
  }
  if (choice.healthEffects) {
    next.health = { energy:70, stress:20, illnesses:[], history:[], ...(next.health??{}) };
    for (const key of ["energy","stress"]) if (choice.healthEffects[key] !== undefined) next.health[key] = Math.max(0,Math.min(100,(next.health[key]??0)+choice.healthEffects[key]));
  }
  if (choice.schoolEffects) {
    const effects = choice.schoolEffects;
    next.school = next.school ?? { enrolled: false, grade: 0, performance: 50, attendance: 90, motivation: 55, history: [] };
    if (effects.enroll) next.school.enrolled = true;
    // Série é um valor absoluto; desempenho, frequência e motivação são
    // variações aplicadas ao estado atual (exceto na matrícula inicial).
    if (effects.grade !== undefined) next.school.grade = effects.grade;
    for (const key of ["performance", "attendance", "motivation"]) {
      if (effects[key] !== undefined) {
        const value = effects.enroll ? effects[key] : (next.school[key] ?? 0) + effects[key];
        next.school[key] = Math.max(0, Math.min(100, Math.round(value)));
      }
    }
    next.school.history = [...(next.school.history ?? []), { year: next.currentYear, age: next.age, choiceId: choice.id, effects }].slice(-80);
  }
  if (choice.storyEffects) {
    const effects = choice.storyEffects;
    if (effects.milestone && !next.story.milestonesSeen.includes(effects.milestone)) next.story.milestonesSeen.push(effects.milestone);
    if (effects.flags) next.story.flags = { ...next.story.flags, ...effects.flags };
    next.story.history.push({ year: next.currentYear, age: next.age, choiceId: choice.id, milestone: effects.milestone ?? null });
    next.story.history = next.story.history.slice(-100);
  }
  next.memories.push(memory);
  next.biography.push({ year: next.currentYear, age: next.age, text: choice.consequence ?? choice.label, category: choice.category ?? "experiência" });
  const timed = advanceTime(next, choice.duration ?? { months: 1 });
  timed.characters = advanceCharacters(timed.characters, timed.currentYear - next.currentYear);
  timed.world = advanceWorld(timed.world, timed.currentYear - next.currentYear, random);
  const integrated = advanceSimulation(next, timed, choice.duration ?? { months: 1 }, random);
  Object.assign(timed, integrated);
  timed.sceneIndex = (next.sceneIndex ?? 0) + 1;
  timed.chapter = Math.floor(timed.sceneIndex / 4) + 1;
  if (!choice.eventResolution) timed.pendingEvent = rollLifeEvent(timed, random);
  timed.updatedAt = date;
  return timed;
}

export function endLife(life, cause = "causa não registrada") {
  if (!life || life.status === "ended") return life;
  return { ...clone(life), status: "ended", endedAt: new Date().toISOString(),
    ending: { cause, year: life.currentYear, age: life.age },
    biography: [...life.biography, { year: life.currentYear, age: life.age, text: `${life.name} morreu aos ${life.age} anos. Causa: ${cause}.`, category: "encerramento" }] };
}
