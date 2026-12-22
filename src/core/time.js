export function advanceTime(life, duration = {}) {
  const months = Math.max(0, Math.round(duration.months ?? 0));
  const days = Math.max(0, Math.round(duration.days ?? 0));
  const totalMonths = (life.time?.month ?? 0) + months + Math.floor(days / 30);
  const years = Math.floor(totalMonths / 12);
  return {
    ...life,
    age: life.age + years,
    currentYear: life.currentYear + years,
    time: { month: totalMonths % 12, day: (life.time?.day ?? 1) + (days % 30), elapsedDays: (life.time?.elapsedDays ?? 0) + days + months * 30 },
    chapter: life.chapter + (years > 0 ? years : 0)
  };
}
