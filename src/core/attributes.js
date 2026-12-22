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

const PROFILES = [
  { intelligence: 8, creativity: 4, curiosity: 7, sociability: -5, resilience: 3, confidence: -4, discipline: 5, perception: 6 },
  { intelligence: -4, creativity: 8, curiosity: 6, sociability: 7, resilience: -2, confidence: 5, discipline: -3, perception: 2 },
  { intelligence: 3, creativity: -3, curiosity: -2, sociability: -7, resilience: 9, confidence: 2, discipline: 8, perception: 5 },
  { intelligence: -2, creativity: 5, curiosity: 9, sociability: 5, resilience: 1, confidence: -5, discipline: -4, perception: 8 },
  { intelligence: 6, creativity: 2, curiosity: 1, sociability: 8, resilience: 4, confidence: 7, discipline: 3, perception: -2 }
];

export function createAttributes(overrides = {}, random = Math.random) {
  const profile = PROFILES[Math.floor(random() * PROFILES.length)];
  const attributes = {};
  for (const key of Object.keys(ATTRIBUTE_DEFINITIONS)) {
    const baseline = key === "health" ? 82 : 45;
    const variation = key === "health" ? Math.floor(random() * 17) : Math.floor(random() * 31) - 15;
    attributes[key] = clamp(overrides[key] ?? baseline + variation + (profile[key] ?? 0));
  }
  return attributes;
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
