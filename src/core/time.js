// Calendário simplificado de 30 dias por mês: meses e dias avançam juntos,
// sem deixar o dia ultrapassar o limite do mês.
export function advanceTime(life, duration = {}) {
  const months = Math.max(0, Math.round(duration.months ?? 0));
  const days = Math.max(0, Math.round(duration.days ?? 0));
  const elapsedDays = (life.time?.elapsedDays ?? 0) + months * 30 + days;
  const absoluteDay = (life.time?.day ?? 1) - 1 + months * 30 + days;
  const totalMonths = (life.time?.month ?? 0) + Math.floor(absoluteDay / 30);
  const years = Math.floor(totalMonths / 12);
  return {
    ...life,
    age: life.age + years,
    currentYear: life.currentYear + years,
    time: {
      month: totalMonths % 12,
      day: (absoluteDay % 30) + 1,
      elapsedDays
    },
    chapter: life.chapter ?? 1
  };
}
