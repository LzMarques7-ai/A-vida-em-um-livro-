import { createLife } from "./core/generation.js";
import { applyChoice } from "./core/state.js";
import { getScene } from "./core/narrative.js";
import { loadLife, saveLife, deleteLife } from "./core/storage.js";
import { renderCreation, renderProfile, renderStory } from "./ui/render.js";

const app = document.querySelector("#app");
const indicator = document.querySelector("#save-indicator");
const startButton = document.querySelector("#start-life");
const resumeButton = document.querySelector("#resume-life");

let currentLife = null;
let previousView = "story";

function setIndicator(message) {
  indicator.textContent = message;
}

function persist() {
  const saved = saveLife(currentLife);
  setIndicator(saved ? "PROGRESSO SALVO" : "FALHA AO SALVAR");
}

function showWelcome() {
  currentLife = null;
  app.innerHTML = `
    <section class="welcome-screen" aria-labelledby="welcome-title">
      <p class="eyebrow">Um simulador de existência</p>
      <h1 id="welcome-title">Uma vida.<br>Mil caminhos.</h1>
      <p class="lead">Você não escolhe onde a história começa. Não escolhe a família, a época ou as circunstâncias. Tudo o que pode fazer é viver — e descobrir no que suas escolhas vão transformar você.</p>
      <div class="welcome-actions">
        <button class="button button-primary" id="start-life" type="button">Começar uma vida</button>
        <button class="button button-secondary" id="resume-life" type="button">Continuar história</button>
      </div>
      <p class="quiet-note">Cada vida é única. Cada escolha deixa marcas.</p>
    </section>`;
  document.querySelector("#start-life").addEventListener("click", showCreation);
  const saved = loadLife();
  const resume = document.querySelector("#resume-life");
  if (!saved) resume.classList.add("is-hidden");
  else resume.addEventListener("click", () => openLife(saved));
  setIndicator(saved ? "HISTÓRIA DISPONÍVEL" : "NOVA HISTÓRIA");
}

function showCreation() {
  renderCreation(app, name => {
    const cleanName = name.trim();
    if (!cleanName) return;
    currentLife = createLife(cleanName);
    persist();
    showStory();
  }, showWelcome);
}

function openLife(life) {
  currentLife = life;
  showStory();
}

function showStory() {
  const scene = getScene(currentLife);
  renderStory(app, currentLife, scene, {
    onChoose: choice => {
      currentLife = applyChoice(currentLife, choice);
      persist();
      showStory();
    },
    onProfile: () => {
      previousView = "story";
      renderProfile(app, currentLife, showStory);
    },
    onExit: () => {
      persist();
      showWelcome();
    }
  });
}

function initialize() {
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      setIndicator("MODO ONLINE");
    });
  }
  startButton.addEventListener("click", showCreation);
  const saved = loadLife();
  if (saved) resumeButton.classList.remove("is-hidden");
  resumeButton.addEventListener("click", () => {
    const life = loadLife();
    if (life) openLife(life);
  });
}

initialize();
