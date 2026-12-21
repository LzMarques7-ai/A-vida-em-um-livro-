import { ATTRIBUTE_DEFINITIONS } from "../core/attributes.js";
import { PERSONALITY_TRAITS } from "../core/personality.js";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderMeter(label, value, description) {
  const item = element("div", "profile-meter");
  const heading = element("div", "meter-heading");
  heading.append(element("span", "meter-label", label), element("span", "meter-value", String(value)));
  const track = element("div", "meter-track");
  track.setAttribute("role", "meter");
  track.setAttribute("aria-label", label);
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuemax", "100");
  track.setAttribute("aria-valuenow", String(value));
  const fill = element("span", "meter-fill");
  fill.style.width = `${value}%`;
  track.append(fill);
  item.append(heading, track);
  if (description) item.append(element("p", "meter-description", description));
  return item;
}

export function renderCreation(container, onSubmit, onBack) {
  const section = element("section", "creation-screen");
  section.append(element("p", "eyebrow", "Antes da primeira página"));
  section.append(element("h1", "", "Como você\nse chamará?"));
  section.append(element("p", "lead", "O resto será decidido pelo mundo. Seu nome é a única coisa que você pode escolher antes de nascer."));

  const form = element("form", "name-form");
  const label = element("label", "field-label", "Nome do protagonista");
  label.htmlFor = "protagonist-name";
  const input = element("input", "text-input");
  input.id = "protagonist-name";
  input.name = "name";
  input.type = "text";
  input.maxLength = 32;
  input.autocomplete = "given-name";
  input.placeholder = "Digite um nome";
  input.required = true;
  const submit = element("button", "button button-primary", "Abrir minha história");
  submit.type = "submit";
  form.append(label, input, submit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    onSubmit(input.value);
  });

  const back = element("button", "text-button", "Voltar");
  back.type = "button";
  back.addEventListener("click", onBack);
  section.append(form, back);
  container.replaceChildren(section);
  input.focus();
}

export function renderStory(container, life, scene, handlers) {
  const section = element("section", "story-screen");
  section.append(element("p", "eyebrow", `CAPÍTULO ${life.chapter} · ${scene.chapter}`));
  section.append(element("h1", "scene-title", scene.title));

  const metadata = element("div", "metadata");
  metadata.append(
    element("span", "", life.age === 0 ? "RECÉM-NASCIDO" : `${life.age} ANOS`),
    element("span", "", `${life.location.city} · ${life.location.state}`),
    element("span", "", String(life.currentYear))
  );
  section.append(metadata, element("div", "rule"));

  const prose = element("div", "prose");
  for (const paragraph of scene.paragraphs) prose.append(element("p", "", paragraph));
  section.append(prose);

  const choices = element("div", "choice-list");
  for (const choice of scene.choices) {
    const button = element("button", "choice-button", choice.label);
    button.type = "button";
    button.addEventListener("click", () => handlers.onChoose(choice));
    choices.append(button);
  }
  section.append(choices, element("div", "rule"));

  const actions = element("div", "story-actions");
  const profile = element("button", "text-button", "Visão geral");
  profile.type = "button";
  profile.addEventListener("click", handlers.onProfile);
  const exit = element("button", "text-button", "Salvar e sair");
  exit.type = "button";
  exit.addEventListener("click", handlers.onExit);
  actions.append(profile, exit);
  section.append(actions);
  container.replaceChildren(section);
}

export function renderProfile(container, life, onBack) {
  const section = element("section", "profile-screen");
  section.append(element("p", "eyebrow", "Registro da vida"));
  section.append(element("h1", "", life.name));

  const facts = [
    ["Idade", `${life.age} anos`],
    ["Nascimento", String(life.birthYear)],
    ["Ano atual", String(life.currentYear)],
    ["Origem", `${life.location.city}, ${life.location.state}`],
    ["Família", life.family],
    ["Memórias", String(life.memories.length)]
  ];
  const list = element("dl", "profile-list");
  for (const [label, value] of facts) {
    list.append(element("dt", "", label), element("dd", "", value));
  }
  section.append(list);

  const attributes = element("section", "profile-section");
  attributes.append(element("h2", "", "Atributos"));
  attributes.append(element("p", "section-intro", "Capacidades e condições que podem mudar com experiências, ambiente e passagem do tempo."));
  for (const [key, definition] of Object.entries(ATTRIBUTE_DEFINITIONS)) {
    attributes.append(renderMeter(definition.label, life.attributes?.[key] ?? 50, definition.description));
  }
  section.append(attributes);

  const personality = element("section", "profile-section");
  personality.append(element("h2", "", "Personalidade"));
  personality.append(element("p", "section-intro", "Tendências atuais, não rótulos permanentes. A personalidade pode se desenvolver ao longo da vida."));
  for (const [key, definition] of Object.entries(PERSONALITY_TRAITS)) {
    const value = life.personality?.traits?.[key] ?? 50;
    personality.append(renderMeter(definition.label, value, definition.description));
  }
  section.append(personality);

  const skills = element("section", "profile-section");
  skills.append(element("h2", "", "Habilidades"));
  skills.append(element("p", "section-intro", "Competências se desenvolvem com prática. O potencial representa um limite individual estimado, não domínio garantido."));
  if (life.skills?.length) {
    for (const skill of life.skills) {
      const entry = element("div", "record-entry");
      entry.append(element("div", "record-title", skill.name));
      entry.append(element("p", "record-meta", `${skill.domain} · domínio ${skill.level}/100 · potencial ${skill.potential}/100`));
      entry.append(element("p", "record-meta", `${skill.practice} pontos de prática registrados`));
      skills.append(entry);
    }
  } else {
    skills.append(element("p", "empty-record", "Nenhuma habilidade identificada. As primeiras atividades e experiências podem revelar interesses e aptidões."));
  }
  section.append(skills);

  const knowledge = element("section", "profile-section");
  knowledge.append(element("h2", "", "Conhecimentos"));
  knowledge.append(element("p", "section-intro", "Assuntos aprendidos e aprofundados ao longo das experiências."));
  if (life.knowledge?.length) {
    for (const item of life.knowledge) {
      const entry = element("div", "record-entry");
      entry.append(element("div", "record-title", item.name));
      entry.append(element("p", "record-meta", `${item.category} · profundidade ${item.depth}/5 · ${item.source}`));
      knowledge.append(entry);
    }
  } else {
    knowledge.append(element("p", "empty-record", "Ainda não há conhecimentos registrados."));
  }
  section.append(knowledge);

  const back = element("button", "button button-secondary", "Voltar à história");
  back.type = "button";
  back.addEventListener("click", onBack);
  section.append(back);
  container.replaceChildren(section);
}
