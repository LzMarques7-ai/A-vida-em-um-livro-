import { createLife } from "./core/generation.js";
import { applyChoice } from "./core/state.js";
import { getScene } from "./core/narrative.js";
import { loadLife, saveLife, loadArchive, saveArchive } from "./core/storage.js";
import { archiveLife } from "./core/archive.js";
import { renderCreation, renderProfile, renderStory } from "./ui/render.js";
const app=document.querySelector("#app"),indicator=document.querySelector("#save-indicator");
const startButton=document.querySelector("#start-life"),resumeButton=document.querySelector("#resume-life");
let currentLife=null;
function setIndicator(message){indicator.textContent=message;}
function persist(){const ok=saveLife(currentLife);setIndicator(ok?"PROGRESSO SALVO":"FALHA AO SALVAR");return ok;}
function showWelcome(){currentLife=null;app.innerHTML=`<section class="welcome-screen" aria-labelledby="welcome-title"><p class="eyebrow">Um simulador de existência</p><h1 id="welcome-title">Uma vida.<br>Mil caminhos.</h1><p class="lead">Você não escolhe onde a história começa. Não escolhe a família, a época ou as circunstâncias. Tudo o que pode fazer é viver — e descobrir no que suas escolhas vão transformar você.</p><div class="welcome-actions"><button class="button button-primary" id="start-life" type="button">Começar uma vida</button><button class="button button-secondary" id="resume-life" type="button">Continuar história</button></div><p class="quiet-note">Cada vida é única. Cada escolha deixa marcas.</p></section>`;document.querySelector("#start-life").addEventListener("click",showCreation);const saved=loadLife(),resume=document.querySelector("#resume-life");if(!saved||saved.status==="ended")resume.classList.add("is-hidden");else resume.addEventListener("click",()=>openLife(saved));setIndicator(saved?"HISTÓRIA DISPONÍVEL":"NOVA HISTÓRIA");const archived=loadArchive();if(archived.length){const shelf=document.createElement("section");shelf.className="archive-shelf";const heading=document.createElement("h2");heading.textContent="Vidas preservadas";shelf.append(heading);for(const item of archived){const row=document.createElement("p");row.textContent=`${item.name} · ${item.birthYear}–${item.currentYear} · ${item.age} anos`;shelf.append(row);}app.querySelector(".welcome-screen")?.append(shelf);}}
function showCreation(){renderCreation(app,name=>{if(!name.trim())return;currentLife=createLife(name);persist();showStory();},showWelcome);}
function openLife(life){currentLife=life;showStory();}
function showStory(){const scene=getScene(currentLife);renderStory(app,currentLife,scene,{onChoose:c=>{currentLife=applyChoice(currentLife,c);persist();showStory();},onProfile:()=>renderProfile(app,currentLife,showStory,saveCurrentToArchive),onExit:()=>{persist();showWelcome();}});}
function saveCurrentToArchive(){const archive=archiveLife(loadArchive(),currentLife);if(saveArchive(archive)){setIndicator("VIDA GUARDADA NO ARQUIVO");}else setIndicator("FALHA AO GUARDAR");}
function initialize(){if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("./service-worker.js").catch(()=>setIndicator("MODO ONLINE"));startButton?.addEventListener("click",showCreation);const saved=loadLife();if(saved&&saved.status!=="ended")resumeButton?.classList.remove("is-hidden");resumeButton?.addEventListener("click",()=>{const life=loadLife();if(life&&life.status!=="ended")openLife(life);});}
initialize();
