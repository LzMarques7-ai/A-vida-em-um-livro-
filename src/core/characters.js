const FIRST_NAMES=["Helena","Miguel","Clara","Arthur","Laura","Theo","Marina","Davi","Alice","Rafael","Lívia","Caio","Isabela","Enzo","Beatriz","Samuel","Cecília","Lucas","Manuela","Gabriel","Joana","Pedro","Yasmin","Bernardo","Vitória","André","Luiza","Heitor","Bianca","Daniel","Aline","Gustavo","Sofia","Nicolas","Catarina","Murilo"];
const LAST_NAMES=["Almeida","Ferreira","Costa","Oliveira","Ribeiro","Martins","Carvalho","Lima","Gomes","Barbosa","Rocha","Mendes","Nascimento","Cardoso","Pereira","Araújo","Teixeira","Moreira"];
const pick=(items,random)=>items[Math.floor(random()*items.length)];
const range=(min,max,random)=>min+Math.floor(random()*(max-min+1));
const id=()=>globalThis.crypto?.randomUUID?.()??`person-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
const TEMPERAMENTS=[
 {warmth:78,openness:68,ambition:42,patience:72,strictness:25},
 {warmth:42,openness:35,ambition:78,patience:38,strictness:74},
 {warmth:61,openness:82,ambition:55,patience:46,strictness:30},
 {warmth:52,openness:48,ambition:35,patience:83,strictness:51},
 {warmth:30,openness:62,ambition:88,patience:29,strictness:68},
 {warmth:88,openness:55,ambition:49,patience:61,strictness:19}
];
export function createCharacter({name,age,role,relationType=role,personality={},goals=[],random=Math.random,bornYear=null}){
 const temperament=pick(TEMPERAMENTS,random);
 return {id:id(),name,age,role,relationType,personality:{...temperament,warmth:clamp(temperament.warmth+range(-12,12,random)),openness:clamp(temperament.openness+range(-10,10,random)),ambition:clamp(temperament.ambition+range(-12,12,random)),...personality},goals:goals.map(title=>({title,progress:0,status:"ativo"})),memories:[],alive:true,status:"presente",bornYear,lastUpdatedYear:bornYear};
}
export function generateFamily(birthYear,random=Math.random,context={}){
 const surname=pick(LAST_NAMES,random),members=[];
 const structure=context.structure??pick(["nuclear","nuclear","single","extended","blended"],random);
 const parentCount=structure==="single"?1:2;
 const parentRoles=parentCount===1?[pick(["mãe","pai"],random)]:["mãe","pai"];
 const parentGoals=["garantir segurança e estabilidade","construir oportunidades para a família","conciliar trabalho e presença em casa","oferecer uma infância diferente da que teve"];
 for(let i=0;i<parentCount;i++){
  const role=parentRoles[i],age=range(22,43,random);
  members.push(createCharacter({name:`${pick(FIRST_NAMES,random)} ${surname}`,age,role,goals:[pick(parentGoals,random)],random,bornYear:birthYear-age}));
 }
 const siblingCount=structure==="extended"?range(1,3,random):structure==="blended"?range(1,2,random):random()<.42?1:0;
 for(let i=0;i<siblingCount;i++){
  const age=range(0,13,random);
  members.push(createCharacter({name:`${pick(FIRST_NAMES,random)} ${surname}`,age,role:pick(["irmã","irmão"],random),goals:[pick(["descobrir novos interesses","conquistar autonomia","ser reconhecido pela família"],random)],random,bornYear:birthYear-age}));
 }
 if(structure==="extended"&&random()>.45){
  const age=range(48,76,random);
  members.push(createCharacter({name:`${pick(FIRST_NAMES,random)} ${surname}`,age,role:pick(["avó","avô"],random),goals:["manter a família unida"],random,bornYear:birthYear-age}));
 }
 if(structure==="blended"&&random()>.5){
  const age=range(25,48,random);
  members.push(createCharacter({name:`${pick(FIRST_NAMES,random)} ${surname}`,age,role:"padrasto ou madrasta",goals:["construir confiança dentro de casa"],random,bornYear:birthYear-age}));
 }
 for(const p of members)p.lastUpdatedYear=birthYear;
 return members.map(p=>({...p,familyStructure:structure}));
}
export function advanceCharacters(characters,years=1,random=Math.random){
 return characters.map(person=>{
  if(!person.alive||years<=0)return person;
  const next={...person,age:person.age+years,lastUpdatedYear:(person.lastUpdatedYear??person.bornYear??0)+years,goals:(person.goals??[]).map(goal=>({...goal}))};
  for(let year=0;year<years;year++){
   for(const goal of next.goals){if(goal.status==="ativo"){goal.progress=Math.min(100,goal.progress+5+Math.floor(random()*13));if(goal.progress===100)goal.status="concluído";}}
   if(random()<.45){const notes=["assumiu uma nova responsabilidade","conheceu alguém que ampliou seus horizontes","enfrentou uma dificuldade cotidiana","mudou de ideia sobre um objetivo","encontrou tempo para um interesse pessoal"];next.memories=[...(next.memories??[]),{year:(person.lastUpdatedYear??0)+year+1,text:`${person.name} ${pick(notes,random)}.`}].slice(-30);}
  }
  return next;
 });
}
export function addCharacterMemory(characters,characterId,memory){return characters.map(p=>p.id===characterId?{...p,memories:[...(p.memories??[]),memory].slice(-40)}:p);}
function clamp(value){return Math.max(0,Math.min(100,Math.round(value)));}
