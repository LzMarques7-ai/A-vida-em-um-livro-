export const PERSONALITY_TRAITS = {
  openness: { label: "Abertura", description: "Disposição para experiências, ideias e mudanças." },
  sensitivity: { label: "Sensibilidade", description: "Intensidade com que percebe e reage a estímulos emocionais." },
  sociability: { label: "Sociabilidade", description: "Tendência a buscar ou evitar interação social." },
  impulsivity: { label: "Impulsividade", description: "Tendência a agir antes de avaliar todas as consequências." },
  persistence: { label: "Persistência", description: "Tendência a continuar diante de obstáculos." },
  empathy: { label: "Empatia", description: "Atenção aos sentimentos e perspectivas de outras pessoas." }
};

const BASE_RANGES = {
  openness: [35, 75],
  sensitivity: [30, 80],
  sociability: [25, 75],
  impulsivity: [20, 65],
  persistence: [30, 75],
  empathy: [30, 75]
};

export function createPersonality(random = Math.random) {
  const traits = {};
  for (const [key, [min, max]] of Object.entries(BASE_RANGES)) {
    traits[key] = min + Math.floor(random() * (max - min + 1));
  }

  return {
    traits,
    development: Object.fromEntries(Object.keys(traits).map(key => [key, 0])),
    history: []
  };
}

export function applyPersonalityEffects(personality, effects = {}, memory = null) {
  const next = {
    traits: { ...personality.traits },
    development: { ...personality.development },
    history: [...personality.history]
  };

  for (const [key, amount] of Object.entries(effects)) {
    if (!Object.hasOwn(PERSONALITY_TRAITS, key) || !Number.isFinite(amount)) continue;
    const change = Math.max(-3, Math.min(3, amount));
    next.development[key] = Math.max(-30, Math.min(30, (next.development[key] ?? 0) + change));
    next.traits[key] = Math.max(0, Math.min(100, next.traits[key] + change));
    if (change !== 0 && memory) {
      next.history.push({ trait: key, change, memoryId: memory.id, year: memory.year });
    }
  }

  return next;
}
