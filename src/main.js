import { createLife } from "./core/generation.js";
import { applyChoice } from "./core/state.js";
import { getScene } from "./core/narrative.js";
import { loadLife, saveLife, deleteLife, loadArchive, saveArchive } from "./core/storage.js";
import { archiveLife } from "./core/archive.js";
import { renderCreation, renderProfile, renderStory } from "./ui/render.js";

const app=document.querySelector("#app");
const indicator=document.querySelector("#save-indicator");
const UI_KEY="a-vida-em-um-livro:ui:v1";
let currentLife=null;
let currentView="welcome";

function setIndicator(message){if(indicator)indicator.textContent=message;}
function saveView(view=currentView){
  currentView=view;
  try{localStorage.setItem(UI_KEY,JSON.stringify({view,lifeId:currentLife?.id??null,updatedAt:Date.now()}));}catch{}
}
function persist(){
  const ok=currentLife?saveLife(currentLife):false;
  setIndicator(ok?"PROGRESSO SALVO":"FALHA AO SALVAR");
  saveView(currentView);
  return ok;
}
function showWelcome(){
  currentLife=null;
  saveView("welcome");
  app.innerHTML=`<section class="welcome-screen" aria-labelledby="welcome-title"><p class="eyebrow">Um simulador de existência</p><h1 id="welcome-title">Uma vida.<br>Mil caminhos.</h1><p class="lead">Você não escolhe onde a história começa. Não escolhe a família, a época ou as circunstâncias. Tudo o que pode fazer é viver — e descobrir no que suas escolhas vão transformar você.</p><div class="welcome-actions"><button class="button button-primary" id="start-life" type="button">Começar uma vida</button><button class="button button-secondary" id="resume-life" type="button">Continuar história</button></div><p class="quiet-note">Cada vida é única. Cada escolha deixa marcas.</p></section>`;
  document.querySelector("#start-life").addEventListener("click",showCreation);
  const saved=loadLife(),resume=document.querySelector("#resume-life");
  if(!saved||saved.status==="ended")resume.classList.add("is-hidden");
  else resume.addEventListener("click",()=>openLife(saved));
  setIndicator(saved?"HISTÓRIA DISPONÍVEL":"NOVA HISTÓRIA");
  const archived=loadArchive();
  if(archived.length){
    const shelf=document.createElement("section");shelf.className="archive-shelf";
    const heading=document.createElement("h2");heading.textContent="Vidas preservadas";shelf.append(heading);
    for(const item of archived){const row=document.createElement("p");row.textContent=`${item.name} · ${item.birthYear}–${item.currentYear} · ${item.age} anos`;shelf.append(row);}
    app.querySelector(".welcome-screen")?.append(shelf);
  }
}
function showCreation(){
  saveView("creation");
  renderCreation(app,name=>{
    if(!name.trim())return;
    const previous=loadLife();
    if(previous&&previous.status!=="ended")saveArchive(archiveLife(loadArchive(),previous));
    deleteLife();
    currentLife=createLife(name);
    if(!persist()){setIndicator("FALHA AO SALVAR A NOVA VIDA");return;}
    showStory();
  },showWelcome);
}
function openLife(life){currentLife=life;showStory();}
function showStory(){
  if(!currentLife)return showWelcome();
  saveView("story");
  const scene=getScene(currentLife);
  renderStory(app,currentLife,scene,{
    onChoose:c=>{currentLife=applyChoice(currentLife,c);persist();showStory();},
    onProfile:()=>showProfile(),
    onExit:()=>{persist();showWelcome();}
  });
}
function showProfile(){
  if(!currentLife)return showWelcome();
  saveView("profile");
  renderProfile(app,currentLife,showStory,saveCurrentToArchive);
}
function saveCurrentToArchive(){
  const archive=archiveLife(loadArchive(),currentLife);
  if(saveArchive(archive))setIndicator("VIDA GUARDADA NO ARQUIVO");
  else setIndicator("FALHA AO GUARDAR");
}
function restore(){
  let savedView="welcome";
  try{savedView=JSON.parse(localStorage.getItem(UI_KEY)??"{}").view??"welcome";}catch{}
  const saved=loadLife();
  if(saved&&saved.status!=="ended"&&(savedView==="story"||savedView==="profile")){
    currentLife=saved;
    if(savedView==="profile")showProfile();else showStory();
    return;
  }
  if(savedView==="creation"){showCreation();return;}
  showWelcome();
}
function initialize(){
  if("serviceWorker" in navigator&&location.protocol!=="file:"){
    navigator.serviceWorker.register("./service-worker.js").catch(()=>setIndicator("MODO ONLINE"));
  }
  window.addEventListener("pagehide",()=>{if(currentLife)saveLife(currentLife);saveView(currentView);});
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&currentLife)saveLife(currentLife);});
  window.addEventListener("pageshow",()=>{if(currentLife)persist();});
  restore();
}
initialize();
