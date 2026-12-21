export const ATTRIBUTE_DEFINITIONS = {
  health: { label: "Saúde", description: "Condição física e disposição geral." },
  intelligence: { label: "Inteligência", description: "Facilidade para compreender padrões e resolver problemas." },
  creativity: { label: "Criatividade", description: "Capacidade de imaginar possibilidades e produzir ideias." },
  curiosity: { label: "Curiosidade", description: "Interesse em explorar, perguntar e descobrir." },
  sociability: { label: "Sociabilidade", description: "Facilidade para interagir e circular entre pessoas." },
  resilience: { label: "Resiliência", description: "Capacidade de se reorganizar diante de dificuldades." },
  confidence: { label: "Autoconfiança", description: "Segurança para agir e expressar opiniões." },
  discipline: { label: "Disciplina", description: "Constância para sustentar esforços e compromissos." },
  perception: { label: "Percepção", description: "Atenção a sinais, detalhes e mudanças no ambiente." }
};

export function createAttributes(overrides = {}) {
  return Object.fromEntries(
    Object.entries(ATTRIBUTE_DEFINITIONS).map(([key]) => [
      key,
      clamp(overrides[key] ?? (key === "health" ? 100 : 50))
    ])
  );
}

export function applyAttributeEffects(attributes, effects = {}) {
  const next = { ...attributes };
  for (const [key, amount] of Object.entries(effects)) {
    if (!Object.hasOwn(ATTRIBUTE_DEFINITIONS, key) || !Number.isFinite(amount)) continue;
    next[key] = clamp((next[key] ?? 50) + amount);
  }
  return next;
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}
