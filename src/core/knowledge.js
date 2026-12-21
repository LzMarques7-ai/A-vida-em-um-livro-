export function createKnowledge({ id, name, category, source = "descoberta", depth = 1, acquiredAt = null }) {
  if (!id || !name || !category) {
    throw new TypeError("Um conhecimento precisa de identificador, nome e categoria.");
  }

  return {
    id,
    name,
    category,
    source,
    depth: Math.max(1, Math.min(5, Math.round(depth))),
    acquiredAt
  };
}

export function addKnowledge(knowledge, entry) {
  const existing = knowledge.find(item => item.id === entry.id);
  if (existing) {
    return knowledge.map(item => item.id === entry.id
      ? { ...item, depth: Math.min(5, item.depth + 1), source: entry.source }
      : item);
  }
  return [...knowledge, entry];
}
