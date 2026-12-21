const FIRST_NAMES=["Helena","Miguel","Clara","Arthur","Laura","Theo","Marina","Davi","Alice","Rafael","Lívia","Caio","Isabela","Enzo","Beatriz","Samuel","Cecília","Lucas","Manuela","Gabriel"];
const LAST_NAMES=["Almeida","Ferreira","Costa","Oliveira","Ribeiro","Martins","Carvalho","Lima","Gomes","Barbosa","Rocha","Mendes"];
const pick=(items,random)=>items[Math.floor(random()*items.length)];
const id=()=>globalThis.crypto?.randomUUID?.()??`person-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
export function createCharacter({name,age,role,relationType=role,personality={},goals=[],random=Math.random}){
 return {id:id(),name,age,role,relationType,personality:{warmth:30+Math.floor(random()*41),openness:25+Math.floor(random()*51),ambition:20+Math.floor(random()*61),...personality},goals:goals.map(title=>({title,progress:0,status:"ativo"})),memories:[],alive:true,status:"presente",bornYear:null,lastUpdatedYear:null};
}
export function generateFamily(birthYear,random=Math.random){
 const surname=pick(LAST_NAMES,random),make=(role,age,goal)=>createCharacter({name:`${pick(FIRST_NAMES,random)} ${surname}`,age,role,goals:[goal],random});
 const members=[make("mãe",22+Math.floor(random()*16),"oferecer estabilidade à família"),make("pai",23+Math.floor(random()*17),"construir um futuro melhor")];
 if(random()>.35)members.push(make(random()>.5?"irmã":"irmão",Math.floor(random()*8),"descobrir o próprio lugar no mundo"));
 for(const p of members){p.bornYear=birthYear-p.age;p.lastUpdatedYear=birthYear;}
 return members;
}
export function advanceCharacters(characters,years=1,random=Math.random){
 return characters.map(person=>{
  if(!person.alive||years<=0)return person;
  const next={...person,age:person.age+years,lastUpdatedYear:(person.lastUpdatedYear??0)+years,goals:(person.goals??[]).map(goal=>({...goal}))};
  for(let year=0;year<years;year++){
   for(const goal of next.goals){if(goal.status==="ativo"){goal.progress=Math.min(100,goal.progress+5+Math.floor(random()*13));if(goal.progress===100)goal.status="concluído";}}
   if(random()<.45){const notes=["assumiu uma nova responsabilidade","conheceu alguém que ampliou seus horizontes","enfrentou uma dificuldade cotidiana","mudou de ideia sobre um objetivo","encontrou tempo para um interesse pessoal"];next.memories=[...(next.memories??[]),{year:(person.lastUpdatedYear??0)+year+1,text:`${person.name} ${pick(notes,random)}.`}].slice(-30);}
  }
  return next;
 });
}
export function addCharacterMemory(characters,characterId,memory){return characters.map(p=>p.id===characterId?{...p,memories:[...(p.memories??[]),memory].slice(-40)}:p);}
