const clamp = value => Math.max(0, Math.min(100, Math.round(value)));
export function createRelationship(characterId, type = "familiar", initial = 50) {
  return { characterId, type, closeness: clamp(initial), trust: clamp(initial), affection: clamp(initial), tension: 0, history: [] };
}
export function changeRelationship(relationships, characterId, effects = {}, memory = null) {
  const found = relationships.some(item => item.characterId === characterId);
  const base = found ? relationships : [...relationships, createRelationship(characterId)];
  return base.map(item => item.characterId !== characterId ? item : ({
    ...item,
    closeness: clamp(item.closeness + (effects.closeness ?? 0)),
    trust: clamp(item.trust + (effects.trust ?? 0)),
    affection: clamp(item.affection + (effects.affection ?? 0)),
    tension: clamp(item.tension + (effects.tension ?? 0)),
    history: memory ? [...item.history, { memoryId: memory.id, year: memory.year, effects }].slice(-40) : item.history
  }));
}
export function relationshipLabel(value) {
  if (value >= 80) return "muito próximo";
  if (value >= 60) return "próximo";
  if (value >= 40) return "em desenvolvimento";
  if (value >= 20) return "distante";
  return "fragilizado";
}
