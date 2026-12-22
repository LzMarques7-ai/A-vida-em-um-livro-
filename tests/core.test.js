import test from "node:test";
import assert from "node:assert/strict";
import { createAttributes, applyAttributeEffects } from "../src/core/attributes.js";
import { createLife } from "../src/core/generation.js";
import { applyChoice } from "../src/core/state.js";
import { createSkill, improveSkill } from "../src/core/skills.js";
import { createKnowledge, addKnowledge } from "../src/core/knowledge.js";
import { rollLifeEvent } from "../src/core/events.js";
import { advanceTime } from "../src/core/time.js";
import { getScene } from "../src/core/narrative.js";

test("cria atributos completos dentro da escala permitida", () => {
  const attributes = createAttributes({ health: 120, curiosity: -10 });
  assert.equal(attributes.health, 100);
  assert.equal(attributes.curiosity, 0);
  assert.ok(attributes.intelligence >= 0 && attributes.intelligence <= 100);
  assert.equal(Object.keys(attributes).length, 9);
});

test("efeitos de atributos ignoram chaves desconhecidas e limitam valores", () => {
  const initial = createAttributes();
  const originalCuriosity = initial.curiosity;
  const next = applyAttributeEffects(initial, { curiosity: 80, unknown: 10 });
  assert.equal(next.curiosity, 100);
  assert.equal(next.unknown, undefined);
  assert.equal(initial.curiosity, originalCuriosity);
});

test("cria vida com sistemas de personagem separados", () => {
  const life = createLife("Alex");
  assert.equal(life.schemaVersion, 5);
  assert.equal(life.name, "Alex");
  assert.equal(life.personality.traits.openness >= 0, true);
  assert.deepEqual(life.skills, []);
  assert.deepEqual(life.knowledge, []);
});

test("escolha gera memória e atualiza estado sem alterar a vida anterior", () => {
  const life = createLife("Alex");
  const next = applyChoice(life, {
    id: "observe",
    label: "Observar",
    memory: "Primeira observação",
    consequence: "Prestou atenção ao ambiente.",
    effects: { curiosity: 3 },
    personalityEffects: { openness: 2 }
  });

  assert.equal(life.memories.length, 0);
  assert.equal(next.memories.length, 1);
  assert.equal(next.attributes.curiosity, life.attributes.curiosity + 3);
  assert.equal(next.personality.traits.openness, life.personality.traits.openness + 2);
  assert.equal(next.age, 0);
});

test("duas escolhas com duração padrão acumulam dois meses sem envelhecimento artificial", () => {
  const life = createLife("Alex");
  const choice = { id: "x", label: "Continuar" };
  const first = applyChoice(life, choice);
  const second = applyChoice(first, choice);
  assert.equal(second.age, 0);
  assert.equal(second.time.month, 2);
  assert.equal(second.currentYear, life.currentYear);
  assert.equal(second.chapter, 1);
});

test("habilidade evolui sem ultrapassar seu potencial", () => {
  const skill = createSkill({ id: "reading", name: "Leitura", domain: "Intelectual", level: 48, potential: 50 });
  const improved = improveSkill([skill], "reading", 10, "2026-12-21");
  assert.equal(improved[0].level, 50);
  assert.equal(improved[0].lastPracticedAt, "2026-12-21");
});

test("conhecimento existente aprofunda em vez de duplicar", () => {
  const entry = createKnowledge({ id: "plants", name: "Botânica básica", category: "Ciência" });
  const updated = addKnowledge([entry], { ...entry, depth: 2, source: "estudo" });
  assert.equal(updated.length, 1);
  assert.equal(updated[0].depth, 2);
});

test("atividades descobrem habilidades e prática posterior desenvolve domínio", () => {
  const life = createLife("Alex");
  const choice = {
    id: "draw",
    label: "Desenhar",
    practice: [{ id: "visual-art", name: "Expressão visual", domain: "Criativo", amount: 6 }]
  };
  const first = applyChoice(life, choice, () => 0.5);
  assert.equal(first.skills.length, 1);
  assert.equal(first.skills[0].name, "Expressão visual");
  assert.equal(first.skills[0].aptitude, 60);
  assert.equal(first.skills[0].potential, 62);
  const second = applyChoice(first, choice, () => 0.5);
  assert.ok(second.skills[0].level > first.skills[0].level);
  assert.equal(second.skills[0].practice, 12);
});

test("escolha pode registrar conhecimento aprendido", () => {
  const life = createLife("Alex");
  const next = applyChoice(life, {
    id: "learn",
    label: "Aprender",
    knowledgeGains: [{ id: "plants", name: "Botânica básica", category: "Ciência" }]
  });
  assert.equal(next.knowledge.length, 1);
  assert.equal(next.knowledge[0].name, "Botânica básica");
  assert.ok(next.knowledge[0].acquiredAt);
});

test("acontecimentos emergentes dependem do contexto e oferecem escolhas reais", () => {
  const life = createLife("Alex", () => 0.5);
  const event = rollLifeEvent(life, () => 0);
  assert.ok(event);
  assert.ok(event.title);
  assert.ok(event.description);
  assert.ok(event.consequences.length >= 2);
  assert.ok(event.consequences.every(choice => choice.eventResolution));
});

test("escolher durante um acontecimento registra a resolução e limpa o evento pendente", () => {
  const life = createLife("Alex", () => 0.5);
  const event = rollLifeEvent(life, () => 0);
  const pending = { ...life, pendingEvent: event };
  const next = applyChoice(pending, event.consequences[0], () => 0.9);
  assert.equal(next.pendingEvent, null);
  assert.ok(next.events.some(item => item.resolved && item.choiceId === event.consequences[0].id));
});

test("calendário mantém dias dentro do mês e avança o ano corretamente", () => {
  const life = createLife("Alex", () => 0.5);
  const next = advanceTime(life, { months: 11, days: 35 });
  assert.equal(next.time.month, 0);
  assert.equal(next.time.day, 6);
  assert.equal(next.age, 1);
  assert.equal(next.currentYear, life.currentYear + 1);
  assert.equal(next.time.elapsedDays, 365);
});

test("a narrativa incorpora a memória anterior e progride entre cenas", () => {
  const life = createLife("Alex", () => 0.5);
  const first = getScene(life);
  const progressed = applyChoice(life, first.choices[0], () => 0.99);
  const second = getScene(progressed);
  assert.notEqual(second.title, first.title);
  assert.ok(second.paragraphs.some(paragraph => paragraph.includes(first.choices[0].memory)));
  assert.equal(progressed.sceneIndex, 1);
});

test("um ano de escolhas também avança o histórico do mundo", () => {
  const life = createLife("Alex", () => 0.5);
  const initialWorldYear = life.world.year;
  const next = applyChoice(life, { id: "year", label: "Viver um ano", duration: { months: 12 } }, () => 0.99);
  assert.equal(next.age, 1);
  assert.equal(next.world.year, initialWorldYear + 1);
  assert.ok(next.world.history.length > life.world.history.length);
});

test("as escolhas mudam de verdade entre cenas consecutivas da mesma idade", () => {
  const life = createLife("Alex", () => 0.5);
  const first = getScene(life);
  const secondLife = applyChoice(life, first.choices[0], () => 0.99);
  const second = getScene(secondLife);
  const thirdLife = applyChoice(secondLife, second.choices[0], () => 0.99);
  const third = getScene(thirdLife);

  assert.equal(secondLife.age, 0);
  assert.notDeepEqual(second.choices.map(item => item.label), first.choices.map(item => item.label));
  assert.notDeepEqual(third.choices.map(item => item.label), second.choices.map(item => item.label));
  assert.equal(secondLife.sceneIndex, 1);
  assert.equal(thirdLife.sceneIndex, 2);
});


test("marcos de vida apresentam transições escolares nas idades certas", () => {
  const life = createLife("Alex", () => 0.5);
  const preschool = getScene({ ...life, age: 4, story: { milestonesSeen: [], flags: {}, history: [] } });
  const school = getScene({ ...life, age: 6, story: { milestonesSeen: ["preschool-entry"], flags: {}, history: [] } });
  const teen = getScene({ ...life, age: 15, story: { milestonesSeen: ["preschool-entry", "primary-school-entry", "middle-school-transition"], flags: {}, history: [] } });
  assert.equal(preschool.title, "Um lugar novo para descobrir");
  assert.equal(school.title, "O primeiro dia de aula");
  assert.equal(teen.title, "Um novo ciclo: ensino médio");
});

test("escolha em marco escolar fica registrada e não reaparece", () => {
  const life = { ...createLife("Alex", () => 0.5), age: 6, story: { milestonesSeen: [], flags: {}, history: [] } };
  const scene = getScene(life);
  const next = applyChoice(life, scene.choices[0], () => 0.99);
  assert.ok(next.story.milestonesSeen.includes("primary-school-entry"));
  assert.equal(next.story.flags.school, "participativo");
  assert.notEqual(getScene(next).title, "O primeiro dia de aula");
});


test("matrícula escolar cria rotina e decisões escolares persistentes", () => {
  const life = { ...createLife("Alex", () => 0.5), age: 6, school: { enrolled: false, grade: 0, performance: 50, attendance: 90, motivation: 55, history: [] }, story: { milestonesSeen: ["preschool-entry"], flags: {}, history: [] } };
  const entry = getScene(life);
  const enrolled = applyChoice(life, entry.choices[0], () => 0.99);
  assert.equal(enrolled.school.enrolled, true);
  assert.equal(enrolled.school.grade, 1);
  const schoolDay = getScene(enrolled);
  assert.equal(schoolDay.chapter, "ENSINO FUNDAMENTAL");
  const studied = applyChoice(enrolled, schoolDay.choices[0], () => 0.99);
  assert.ok(studied.school.performance > enrolled.school.performance);
  assert.ok(studied.school.history.length > enrolled.school.history.length);
});

test("desempenho escolar baixo altera a situação e oferece recuperação", () => {
  const life = { ...createLife("Alex", () => 0.5), age: 9, school: { enrolled: true, grade: 4, performance: 25, attendance: 80, motivation: 30, history: [] }, story: { milestonesSeen: ["primary-school-entry"], flags: {}, history: [] } };
  const scene = getScene(life);
  assert.equal(scene.title, "As matérias estão ficando para trás");
  assert.ok(scene.choices.some(item => item.id === "school-recovery-study"));
  const next = applyChoice(life, scene.choices[0], () => 0.99);
  assert.ok(next.school.performance > life.school.performance);
});

test("a progressão anual avança série sem perder o histórico escolar", () => {
  const life = { ...createLife("Alex", () => 0.5), age: 8, currentYear: 2030, school: { enrolled: true, grade: 3, performance: 70, attendance: 90, motivation: 70, history: [] } };
  const next = applyChoice(life, { id: "year-school", label: "Passar um ano", duration: { months: 12 } }, () => 0.99);
  assert.equal(next.school.grade, 4);
  assert.equal(next.school.history.at(-1).type, "progressão anual");
});


test("marcos atrasados não são perdidos quando uma escolha atravessa a idade prevista", () => {
  const base = createLife("Alex", () => 0.5);
  const skipped = { ...base, age: 6, story: { milestonesSeen: [], flags: {}, history: [] } };
  const first = getScene(skipped);
  assert.equal(first.title, "Um lugar novo para descobrir");
  const afterPreschool = applyChoice(skipped, first.choices[0], () => 0.99);
  const second = getScene(afterPreschool);
  assert.equal(second.title, "O primeiro dia de aula");
  const afterSchoolEntry = applyChoice(afterPreschool, second.choices[0], () => 0.99);
  const third = getScene(afterSchoolEntry);
  assert.notEqual(third.title, "Um lugar novo para descobrir");
  assert.notEqual(third.title, "O primeiro dia de aula");
});


test("sistema escolar mantém disciplinas, professores e colegas persistentes", () => {
  const life = createLife("Alex", () => 0.5);
  assert.equal(life.school.subjects.length, 7);
  assert.ok(life.school.teachers.length >= 3);
  assert.equal(life.school.classmates.length, 5);
  const before = life.school.classmates[0].id;
  const enrolled = applyChoice({ ...life, age: 6 }, { id: "enroll", label: "Matricular", schoolEffects: { enroll: true, grade: 1, performance: 65, attendance: 95, motivation: 70 } }, () => 0.99);
  assert.equal(enrolled.school.enrolled, true);
  assert.equal(enrolled.school.classmates[0].id, before);
  assert.equal(enrolled.school.subjects.length, 7);
});

test("aprovação escolar depende de desempenho e frequência", () => {
  const life = { ...createLife("Alex", () => 0.5), age: 8, currentYear: 2030, school: { ...createLife("Bia", () => 0.5).school, enrolled: true, grade: 3, performance: 80, attendance: 90, motivation: 70, progressMonths: 0, subjects: createLife("Caio", () => 0.5).school.subjects.map(subject => ({ ...subject, grade: 80 })) } };
  const passed = applyChoice(life, { id: "school-year", label: "Concluir ano letivo", duration: { months: 12 } }, () => 0.99);
  assert.equal(passed.school.grade, 4);
  assert.equal(passed.school.exams.at(-1).passed, true);
  const failedLife = { ...life, school: { ...life.school, attendance: 50, progressMonths: 0 } };
  const failed = applyChoice(failedLife, { id: "school-fail", label: "Concluir ano letivo", duration: { months: 12 } }, () => 0.99);
  assert.equal(failed.school.grade, 3);
  assert.equal(failed.school.exams.at(-1).passed, false);
});
