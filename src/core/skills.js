export const SKILL_DOMAINS = [
  "Intelectual",
  "Criativo",
  "Social",
  "Físico",
  "Prático"
];

export function createSkill({ id, name, domain, level = 0, potential = 50, source = "experiência" }) {
  if (!id || !name || !SKILL_DOMAINS.includes(domain)) {
    throw new TypeError("Uma habilidade precisa de identificador, nome e domínio válidos.");
  }

  return {
    id,
    name,
    domain,
    level: clamp(level),
    potential: clamp(potential),
    source,
    practice: 0,
    discoveredAt: null,
    lastPracticedAt: null
  };
}

export function improveSkill(skills, skillId, amount, date) {
  if (!Number.isFinite(amount) || amount <= 0) return skills;
  return skills.map(skill => {
    if (skill.id !== skillId) return skill;
    const gain = Math.min(amount, Math.max(0, skill.potential - skill.level));
    return {
      ...skill,
      level: clamp(skill.level + gain),
      practice: skill.practice + amount,
      lastPracticedAt: date
    };
  });
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}
