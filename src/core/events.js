const pick=(items,random)=>items[Math.min(items.length-1,Math.floor(random()*items.length))];
const id=()=>globalThis.crypto?.randomUUID?.()??`event-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;

export function createEvent({ id: eventId, title, description, year, age, category = "cotidiano", consequences = [] }) {
  return { id: eventId ?? id(), title, description, year, age, category, consequences, resolved: false };
}
export function resolveEvent(event, choiceId) {
  return { ...event, resolved: true, choiceId };
}

// Eventos emergentes: não substituem a narrativa principal; interrompem a rotina
// quando contexto, idade e relações tornam uma situação plausível.
export function rollLifeEvent(life, random = Math.random) {
  if (!life || life.status === "ended" || life.pendingEvent || random() > 0.27) return null;
  const people=(life.characters??[]).filter(p=>p.alive);
  const person=people.length?pick(people,random):null;
  const relation=person?(life.relationships??[]).find(r=>r.characterId===person.id):null;
  const lowResources=(life.origin?.resources??50)<42;
  const lowTrust=(relation?.trust??50)<38;
  const age=life.age??0;
  const pools=[];
  if(age<6&&person)pools.push({
    title:"Uma mudança na rotina da casa",
    description:`${person.name} parece estar lidando com algo que ainda não consegue explicar direito. A rotina muda, e você percebe a diferença mesmo sem compreender todos os motivos.`,
    category:"família",
    choices:[
      {id:"event-family-presence",label:"Buscar a proximidade de ${person.name}",consequence:"A presença de ${person.name} se torna uma referência importante neste período.",effects:{resilience:1},relationshipEffects:[{characterId:person.id,effects:{closeness:3,affection:2}}],duration:{months:2}},
      {id:"event-family-observe",label:"Observar em silêncio antes de reagir",consequence:"Você se adapta aos poucos e aprende a reconhecer mudanças no ambiente.",effects:{perception:2,curiosity:1},duration:{months:1}}
    ]
  });
  if(age>=6&&age<18)pools.push({
    title:"Algo aconteceu entre colegas",
    description:"Uma situação na escola ou no grupo de convivência coloca você diante de uma escolha: participar, se afastar ou tentar entender o que realmente aconteceu.",
    category:"social",
    choices:[
      {id:"event-social-defend",label:"Defender quem parece estar sendo injustiçado",consequence:"Sua atitude é percebida. Algumas pessoas passam a confiar mais em você; outras não gostam de ser confrontadas.",effects:{confidence:2,sociability:1},personalityEffects:{empathy:2},duration:{months:1}},
      {id:"event-social-listen",label:"Ouvir os dois lados antes de tomar partido",consequence:"Você evita uma conclusão apressada e percebe que conflitos raramente têm uma única versão.",effects:{perception:2,intelligence:1},personalityEffects:{empathy:1},duration:{months:1}},
      {id:"event-social-avoid",label:"Não se envolver e preservar sua tranquilidade",consequence:"Você evita o conflito imediato, mas alguém pode interpretar seu silêncio como indiferença.",effects:{resilience:1},duration:{months:1}}
    ]
  });
  if(age>=16&&age<35)pools.push({
    title:"Uma oportunidade com prazo curto",
    description:lowResources
      ?"Surge uma oportunidade que pode ajudar sua família ou abrir uma porta para o futuro, mas aceitá-la exigirá tempo e esforço que você não tem sobrando."
      :"Uma oportunidade aparece de maneira inesperada. Ela parece promissora, embora ainda não esteja claro o que será necessário abrir mão para aproveitá-la.",
    category:"oportunidade",
    choices:[
      {id:"event-opportunity-accept",label:"Aceitar e reorganizar sua rotina",consequence:"Você assume o desafio. A oportunidade pode render experiência, mas cobra energia e disciplina.",effects:{discipline:2,confidence:1,health:-1},practice:[{id:"adaptability",name:"Adaptação a oportunidades",domain:"Prático",amount:4}],duration:{months:3}},
      {id:"event-opportunity-prepare",label:"Pedir tempo para se preparar melhor",consequence:"Você tenta reduzir os riscos antes de decidir. Nem toda oportunidade espera, mas preparação também tem valor.",effects:{intelligence:1,perception:1},duration:{months:1}},
      {id:"event-opportunity-decline",label:"Recusar e proteger o que já construiu",consequence:"Você preserva sua estabilidade atual, mesmo sabendo que talvez não tenha outra chance igual tão cedo.",effects:{resilience:1},duration:{months:2}}
    ]
  });
  if(age>=18&&person&&lowTrust)pools.push({
    title:"Uma conversa que ficou pendente",
    description:`${person.name} parece evitar um assunto entre vocês. A distância não surgiu de uma única atitude, mas o silêncio começa a pesar.`,
    category:"relacionamento",
    choices:[
      {id:"event-relation-talk",label:"Procurar ${person.name} e conversar com sinceridade",consequence:"A conversa não resolve tudo, mas abre espaço para reconstruir a confiança.",relationshipEffects:[{characterId:person.id,effects:{trust:6,closeness:2,tension:-4}}],effects:{confidence:1},duration:{months:1}},
      {id:"event-relation-space",label:"Dar espaço e esperar o momento certo",consequence:"Você respeita o tempo da outra pessoa, embora a distância permaneça por enquanto.",relationshipEffects:[{characterId:person.id,effects:{tension:-1}}],effects:{resilience:1},duration:{months:2}},
      {id:"event-relation-confront",label:"Exigir uma explicação",consequence:"Você deixa claro que o silêncio também tem consequências. A conversa pode esclarecer as coisas ou aprofundar o desgaste.",relationshipEffects:[{characterId:person.id,effects:{trust:-2,tension:5}}],effects:{confidence:1},duration:{months:1}}
    ]
  });
  if(!pools.length)return null;
  const selected=pick(pools,random);
  const choices=selected.choices.map(item=>{
    const label=item.label.replaceAll("${person.name}",person?.name??"essa pessoa");
    const consequence=item.consequence.replaceAll("${person.name}",person?.name??"essa pessoa");
    return {...item,label,consequence,eventResolution:true,memory:selected.title,category:selected.category};
  });
  return createEvent({title:selected.title,description:selected.description,year:life.currentYear,age,category:selected.category,consequences:choices});
}
