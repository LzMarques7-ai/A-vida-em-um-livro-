import { ATTRIBUTE_DEFINITIONS } from "../core/attributes.js";
import { PERSONALITY_TRAITS } from "../core/personality.js";
import { relationshipLabel } from "../core/relationships.js";
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function meter(label,value,description){const item=el("div","profile-meter"),head=el("div","meter-heading");head.append(el("span","meter-label",label),el("span","meter-value",String(value)));const track=el("div","meter-track");track.setAttribute("role","meter");track.setAttribute("aria-label",label);track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");track.setAttribute("aria-valuenow",String(value));const fill=el("span","meter-fill");fill.style.width=`${value}%`;track.append(fill);item.append(head,track);if(description)item.append(el("p","meter-description",description));return item;}
export function renderCreation(container,onSubmit,onBack){const s=el("section","creation-screen");s.append(el("p","eyebrow","Antes da primeira página"),el("h1","","Como você\nse chamará?"),el("p","lead","O resto será decidido pelo mundo. Seu nome é a única coisa que você pode escolher antes de nascer."));const form=el("form","name-form"),label=el("label","field-label","Nome do protagonista");label.htmlFor="protagonist-name";const input=el("input","text-input");Object.assign(input,{id:"protagonist-name",name:"name",type:"text",maxLength:32,autocomplete:"given-name",placeholder:"Digite um nome",required:true});const submit=el("button","button button-primary","Abrir minha história");submit.type="submit";form.append(label,input,submit);form.addEventListener("submit",e=>{e.preventDefault();onSubmit(input.value);});const back=el("button","text-button","Voltar");back.type="button";back.addEventListener("click",onBack);s.append(form,back);container.replaceChildren(s);input.focus();}
export function renderStory(container,life,scene,handlers){const s=el("section","story-screen");if(scene.chapter==="ACONTECIMENTO")s.classList.add("event-scene");const timeline=el("section","life-timeline");timeline.setAttribute("aria-label","Momento atual da vida");const date=el("div","timeline-date");date.append(el("span","timeline-year",String(life.currentYear)),el("span","timeline-caption",`ANO · MÊS ${(life.time?.month??0)+1}`));const age=el("div","timeline-age");age.append(el("span","timeline-age-value",life.age===0?"0":String(life.age)),el("span","timeline-caption",life.age===0?"RECÉM-NASCIDO":life.age===1?"ANO DE VIDA":"ANOS DE VIDA"));const place=el("div","timeline-place");place.append(el("span","timeline-place-value",life.location.city??life.location.region??life.world?.setting??"Local desconhecido"),el("span","timeline-caption",life.location.state??life.world?.genre??"Mundo"));timeline.append(date,age,place);s.append(timeline);const worldBanner=el("section","world-banner");worldBanner.append(el("span","world-banner-kicker","UNIVERSO GERADO"),el("strong","world-banner-title",life.world?.genre??"Mundo contemporâneo"),el("span","world-banner-detail",`${life.world?.setting??life.location.city??"Origem desconhecida"} · ${life.species?.name??"Humano"}${life.world?.powerSystem?` · ${life.world.powerSystem.name}`:" · sem sistema de poderes"}`));s.append(worldBanner,el("p","eyebrow story-chapter",`CAPÍTULO ${life.chapter} · ${scene.chapter}`),el("h1","scene-title",scene.title),el("div","rule"));const prose=el("div","prose");for(const p of scene.paragraphs)prose.append(el("p","",p));s.append(prose);const choices=el("div","choice-list");for(const c of scene.choices){const b=el("button","choice-button");b.type="button";b.append(el("span","choice-label",c.label),el("span","choice-description",c.consequence??""));b.addEventListener("click",()=>handlers.onChoose(c));choices.append(b);}s.append(choices,el("div","rule"));const actions=el("div","story-actions"),profile=el("button","text-button","Ficha da vida"),exit=el("button","text-button","Salvar progresso e sair");profile.type=exit.type="button";profile.addEventListener("click",handlers.onProfile);exit.addEventListener("click",handlers.onExit);actions.append(profile,exit);s.append(actions);container.replaceChildren(s);}
export function renderProfile(container,life,onBack,onArchive=()=>{}){
  const s=el("section","profile-screen");
  const hero=el("header","profile-hero");
  hero.append(el("p","eyebrow","ARQUIVO PESSOAL"),el("h1","profile-name",life.name));
  hero.append(el("p","profile-subtitle",`${life.lifeStage??"Nascimento"} · ${life.age} anos · ${life.location?.city??life.world?.setting??"origem desconhecida"} · ${life.currentYear}`));
  const summary=el("div","profile-summary");
  for(const [value,label] of [[String(life.age),"IDADE"],[String(life.currentYear),"ANO ATUAL"],[String(life.memories?.length??0),"MEMÓRIAS"],[String(life.characters?.filter(p=>p.alive).length??0),"PESSOAS"]]){
    const stat=el("div","profile-summary-stat");stat.append(el("strong","",value),el("span","",label));summary.append(stat);
  }
  hero.append(summary);s.append(hero);

  const section=(number,title,description,open=false)=>{
    const details=el("details","profile-section profile-disclosure");
    details.open=open;
    const summary=el("summary","profile-section-heading");
    summary.append(el("span","profile-section-number",number),el("span","profile-section-title",title),el("span","profile-section-toggle","＋"));
    details.append(summary);
    if(description)details.append(el("p","section-intro",description));
    return details;
  };
  const overview=section("01","Origem e contexto","As circunstâncias em que esta vida começou.",true);
  const facts=[
    ["Nascimento",String(life.birthYear)],["Cidade",life.location?.city??"Não registrada"],
    ["Região",life.location?.state??life.location?.region??"Não registrada"],
    ["Estrutura familiar",life.family??"Não registrada"],
    ["Condição material",life.origin?.socialClass??"Não registrada"],
    ["Recursos da família",life.origin? `${life.origin.resources}/100`:"Não registrados"],
    ["Estabilidade",life.origin? `${life.origin.stability}/100`:"Não registrada"]
  ];
  const dl=el("dl","profile-facts");
  for(const [label,value] of facts){dl.append(el("dt","",label),el("dd","",value));}
  overview.append(dl);
  overview.append(el("p","profile-context",life.household??""));
  s.append(overview);

  const world=section("02","Mundo","Espécie, ambiente e regras que cercam a existência.");
  world.append(el("p","profile-context",`${life.world?.genre??life.world?.era??"Época contemporânea"} · ${life.world?.setting??life.location?.city??"local desconhecido"}.`));
  world.append(el("p","profile-context",`${life.species?.name??"Humano"} · ${life.appearance?.heightCm??"—"} cm · ${life.appearance?.build??"aparência não registrada"} · pele ${life.appearance?.skin??"—"} · olhos ${life.appearance?.eyes??"—"} · cabelo ${life.appearance?.hair??"—"}.`));
  if(life.power?.systemName)world.append(el("p","profile-context",`Sistema: ${life.power.systemName} · aptidão ${life.power.aptitude}/100 · potencial ${life.power.potential}/100 · domínio ${life.power.mastery}/100 · prática ${life.power.practice??0}.`));
  else world.append(el("p","profile-context","Nenhum sistema de poder foi identificado nesta vida."));
  s.append(world);

  const lifeSystems=section("03","Vida cotidiana","Educação, trabalho, recursos e saúde evoluem junto com o tempo.");
  const systemFacts=[["Etapa de vida",life.lifeStage??"Nascimento"],["Escolaridade",life.school?.graduated?"Ensino médio concluído":life.school?.enrolled?String(life.school.grade)+"º ano":"Não matriculado"],["Trabalho",life.career?.position??life.career?.status??"Sem profissão"],["Renda mensal","R$ "+Number(life.economy?.income??0).toLocaleString("pt-BR")],["Saldo","R$ "+Number(life.economy?.balance??0).toLocaleString("pt-BR")],["Dívida","R$ "+Number(life.economy?.debt??0).toLocaleString("pt-BR")],["Energia",String(life.health?.energy??70)+"/100"],["Estresse",String(life.health?.stress??20)+"/100"]];
  const systemList=el("dl","profile-facts");for(const [label,value] of systemFacts)systemList.append(el("dt","",label),el("dd","",value));lifeSystems.append(systemList);
  for(const item of (life.timeline??[]).slice(-12).reverse())lifeSystems.append(el("p","record-meta",String(item.year)+" · "+item.age+" anos · "+item.stage+": "+item.summary));s.append(lifeSystems);

  const people=section("04","Pessoas importantes","Quem faz parte da sua história e como os vínculos estão hoje.");
  for(const p of life.characters??[]){
    const rel=(life.relationships??[]).find(x=>x.characterId===p.id);
    const entry=el("article","profile-person");
    const top=el("div","profile-person-top");top.append(el("strong","",p.name),el("span","profile-person-age",p.alive?`${p.age} anos`:"falecido"));entry.append(top);
    entry.append(el("p","record-meta",p.role));
    if(rel)entry.append(el("p","record-meta",`Proximidade ${rel.closeness}/100 · confiança ${rel.trust}/100`));
    if(p.goals?.length)entry.append(el("p","record-meta",`Objetivos: ${p.goals.map(g=>typeof g==="string"?g:`${g.title} (${g.status}, ${g.progress}%)`).join(" · ")}`));
    people.append(entry);
  }
  if(!life.characters?.length)people.append(el("p","empty-record","Ainda não há pessoas registradas."));
  s.append(people);

  const attrs=section("05","Condição e personalidade","Características atuais — não são rótulos definitivos.");
  const grid=el("div","profile-meter-grid");
  for(const [key,definition] of Object.entries(ATTRIBUTE_DEFINITIONS))grid.append(meter(definition.label,life.attributes?.[key]??50,definition.description));
  attrs.append(grid);
  const personality=el("h3","profile-subheading","Traços de personalidade");attrs.append(personality);
  const traits=el("div","profile-meter-grid");
  for(const [key,definition] of Object.entries(PERSONALITY_TRAITS))traits.append(meter(definition.label,life.personality?.traits?.[key]??50,definition.description));
  attrs.append(traits);s.append(attrs);

  const skills=section("06","Habilidades e conhecimentos","O que foi desenvolvido, aprendido ou descoberto.");
  if(life.skills?.length){
    for(const skill of life.skills){
      const card=el("article","skill-card");card.append(el("div","skill-card-title",skill.name),el("p","record-meta",skill.domain));
      card.append(meter("Domínio",skill.level,skill.level>=skill.potential?"Potencial atual alcançado.":"Pode evoluir com prática."));
      const stats=el("p","record-meta",`Aptidão ${skill.aptitude??"—"} · potencial ${skill.potential} · prática ${skill.practice}`);
      card.append(stats);if(skill.description)card.append(el("p","skill-description",skill.description));skills.append(card);
    }
  }else skills.append(el("p","empty-record","Nenhuma habilidade desenvolvida ainda."));
  if(life.knowledge?.length)for(const item of life.knowledge)skills.append(el("p","record-meta",`${item.name} · ${item.category} · profundidade ${item.depth}/5`));
  else skills.append(el("p","empty-record","Nenhum conhecimento registrado ainda."));
  s.append(skills);

  const history=section("07","Memórias e trajetória","Momentos que ficaram registrados nesta vida.");
  const records=[...(life.memories??[])].reverse();
  if(records.length)for(const item of records.slice(0,40)){
    const entry=el("article","profile-memory");entry.append(el("span","profile-memory-date",`${item.year??life.currentYear} · ${item.age??life.age} anos`),el("strong","",item.title??item.description??"Memória"),el("p","",item.description??""));history.append(entry);
  }else history.append(el("p","empty-record","A história ainda está começando."));
  s.append(history);

  const actions=el("div","profile-actions");
  const back=el("button","button button-primary","Voltar à história");back.type="button";back.addEventListener("click",onBack);
  const archive=el("button","button button-secondary","Guardar esta vida no arquivo");archive.type="button";archive.addEventListener("click",onArchive);
  actions.append(back,archive);s.append(actions);
  container.replaceChildren(s);
}
