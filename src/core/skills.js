export const SKILL_DOMAINS = ["Intelectual", "Criativo", "Social", "Físico", "Prático"];

export function createSkill({ id, name, domain, level = 0, potential = 50, source = "experiência", discoveredAt = null }) {
  if (!id || !name || !SKILL_DOMAINS.includes(domain)) {
    throw new TypeError("Uma habilidade precisa de identificador, nome e domínio válidos.");
  }

  return {
    id, name, domain,
    level: clamp(level),
    potential: clamp(potential),
    source,
    practice: 0,
    discoveredAt,
    lastPracticedAt: null
  };
}

export function practiceSkill(skills, activity, date, random = Math.random) {
  if (!activity?.id || !activity?.name || !SKILL_DOMAINS.includes(activity.domain)) return skills;
  const amount = Math.max(1, Math.min(10, Math.round(activity.amount ?? 1)));
  const existing = skills.find(skill => skill.id === activity.id);

  if (!existing) {
    const potential = 45 + Math.floor(random() * 46);
    const initialGain = Math.min(potential, Math.max(1, Math.floor(amount / 2)));
    return [...skills, {
      ...createSkill({
        id: activity.id,
        name: activity.name,
        domain: activity.domain,
        level: initialGain,
        potential,
        source: activity.source ?? "primeira experiência",
        discoveredAt: date
      }),
      practice: amount,
      lastPracticedAt: date
    }];
  }

  return skills.map(skill => {
    if (skill.id !== activity.id) return skill;
    const gain = skill.level >= skill.potential ? 0 : Math.max(1, Math.floor(amount / 3));
    return {
      ...skill,
      level: clamp(Math.min(skill.potential, skill.level + gain)),
      practice: skill.practice + amount,
      lastPracticedAt: date
    };
  });
}

export function improveSkill(skills, skillId, amount, date) {
  if (!Number.isFinite(amount) || amount <= 0) return skills;
  return skills.map(skill => {
    if (skill.id !== skillId) return skill;
    const gain = Math.min(amount, Math.max(0, skill.potential - skill.level));
    return { ...skill, level: clamp(skill.level + gain), practice: skill.practice + amount, lastPracticedAt: date };
  });
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}
