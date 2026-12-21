export function createWorld(origin, random = Math.random) {
  const eras = ["contemporânea", "contemporânea"];
  return {
    era: eras[Math.floor(random()*eras.length)],
    year: origin.year,
    location: { city: origin.city, state: origin.state, country: "Brasil" },
    institutions: ["família", "comunidade", "escola"],
    events: [],
    populationSeed: Math.floor(random()*1_000_000_000),
    history: [{ year: origin.year, event: "A vida do protagonista começou." }]
  };
}
export function recordWorldEvent(world, event) {
  return { ...world, events: [...world.events, event].slice(-200), history: [...world.history, event].slice(-300) };
}
