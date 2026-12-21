export function applyChoice(life, choice) {
  const next = structuredClone(life);
  for (const [attribute, amount] of Object.entries(choice.effects ?? {})) {
    if (Object.hasOwn(next.attributes, attribute)) {
      next.attributes[attribute] = Math.max(0, Math.min(100, next.attributes[attribute] + amount));
    }
  }

  next.memories.push({
    id: crypto.randomUUID(),
    year: next.currentYear,
    age: next.age,
    title: choice.memory,
    description: choice.consequence
  });

  next.sceneIndex += 1;
  if (next.sceneIndex % 2 === 0) {
    next.age += 1;
    next.currentYear += 1;
    next.chapter += 1;
  }
  next.updatedAt = new Date().toISOString();
  return next;
}
