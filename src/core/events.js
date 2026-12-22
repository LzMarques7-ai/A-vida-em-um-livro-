export function createEvent({ id, title, description, year, age, category = "cotidiano", consequences = [] }) {
  return { id, title, description, year, age, category, consequences, resolved: false };
}
export function resolveEvent(event, choiceId) {
  return { ...event, resolved: true, choiceId };
}
