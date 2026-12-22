export const SKILL_DOMAINS = ["Intelectual", "Criativo", "Social", "Físico", "Prático"];

export function createSkill({
  id, name, domain, level = 0, potential = 50, aptitude = 50,
  source = "experiência", discoveredAt = null, applications = [],
  limitations = [], prerequisites = [], description = ""
}) {
  if (!id || !name || !SKILL_DOMAINS.includes(domain)) {
    throw new TypeError("Uma habilidade precisa de identificador, nome e domínio válidos.");
  }
  return {
    id, name, domain, description,
    level: clamp(level), potential: clamp(potential), aptitude: clamp(aptitude),
    source, practice: 0, discoveredAt, lastPracticedAt: null,
    applications: [...applications], limitations: [...limitations],
    prerequisites: [...prerequisites], milestones: [],
    history: discoveredAt ? [{ type: "descoberta", date: discoveredAt, level: clamp(level) }] : []
  };
}

export function practiceSkill(skills, activity, date, random = Math.random) {
  if (!activity?.id || !activity?.name || !SKILL_DOMAINS.includes(activity.domain)) return skills;
  const amount = Math.max(1, Math.min(10, Math.round(activity.amount ?? 1)));
  const existing = skills.find(skill => skill.id === activity.id);

  if (!existing) {
    const aptitude = 30 + Math.floor(random() * 61);
    const potential = Math.min(98, Math.max(aptitude, aptitude + Math.floor(random() * 20) - 8));
    const initialGain = Math.min(potential, Math.max(1, Math.floor(amount / 2)));
    const skill = createSkill({
      ...activity, level: initialGain, aptitude, potential,
      source: activity.source ?? "primeira experiência",
      discoveredAt: date,
      description: activity.description ?? "Uma capacidade que começou a se revelar por meio da experiência.",
      applications: activity.applications ?? [],
      limitations: activity.limitations ?? [],
      prerequisites: activity.prerequisites ?? []
    });
    return [{ ...skill, practice: amount, lastPracticedAt: date }];
  }

  return skills.map(skill => {
    if (skill.id !== activity.id) return skill;
    const gain = skill.level >= skill.potential ? 0 : Math.max(1, Math.floor(amount * (skill.aptitude / 100) / 2));
    const level = clamp(Math.min(skill.potential, skill.level + gain));
    const milestones = [...(skill.milestones ?? [])];
    for (const mark of [25, 50, 75, 90]) {
      if (skill.level < mark && level >= mark) milestones.push({ level: mark, date });
    }
    return {
      ...skill, level, practice: skill.practice + amount,
      lastPracticedAt: date, milestones,
      history: [...(skill.history ?? []), { type: "prática", date, level }].slice(-40)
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
