function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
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
    ["Origem", `${life.location.city}, ${life.location.state}`],
    ["Família", life.family],
    ["Memórias", String(life.memories.length)]
  ];
  const list = element("dl", "profile-list");
  for (const [label, value] of facts) {
    list.append(element("dt", "", label), element("dd", "", value));
  }
  section.append(list);
  section.append(element("p", "small-note", "Os atributos e traços ainda estão em desenvolvimento. Eles não são apresentados como números definitivos nesta versão."));
  const back = element("button", "button button-secondary", "Voltar à história");
  back.type = "button";
  back.addEventListener("click", onBack);
  section.append(back);
  container.replaceChildren(section);
}
