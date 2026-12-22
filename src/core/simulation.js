// Motor integrado: cada avanço de tempo atualiza dimensões conectadas da vida.
const clamp=(n,min=0,max=100)=>Math.max(min,Math.min(max,Math.round(n)));
const clone=value=>JSON.parse(JSON.stringify(value));
const stages=[{age:0,name:"Nascimento"},{age:3,name:"Primeira infância"},{age:6,name:"Infância"},{age:12,name:"Pré-adolescência"},{age:15,name:"Adolescência"},{age:18,name:"Vida adulta"},{age:30,name:"Vida adulta"},{age:60,name:"Maturidade"},{age:70,name:"Velhice"}];
export function getLifeStage(age=0){return [...stages].reverse().find(item=>age>=item.age)?.name??"Nascimento";}
function addRecord(list,record,limit=120){return [...(list??[]),record].slice(-limit);}
function advanceEducation(life,months){
 const school={enrolled:false,grade:0,performance:50,attendance:90,motivation:55,history:[],...(life.school??{})};
 if(school.enrolled&&life.age>=6&&life.age<18&&months>0){
  school.progressMonths=(school.progressMonths??0)+months;
  while(school.progressMonths>=12&&school.grade<12){school.progressMonths-=12;school.grade++;school.history=addRecord(school.history,{year:life.currentYear,age:life.age,type:"progressão anual",grade:school.grade});}
  school.performance=clamp(school.performance+(school.motivation>=60?1:-1)*Math.floor(months/3));
  if(life.age>=18&&school.grade>=12)school.graduated=true;
 }
 return school;
}
function advanceEconomy(life,months){
 const economy={balance:0,income:0,expenses:0,debt:0,history:[],...(life.economy??{})};
 const career={status:"sem profissão",field:null,position:null,experience:0,education:null,...(life.career??{})};
 const records=[];
 for(let i=0;i<months;i++){
  if(life.age>=18&&career.status==="empregado"){
   economy.balance+=Math.max(0,economy.income-economy.expenses);
   career.experience+=1/12;
  }
  if(economy.debt>0)economy.debt=Math.max(0,Math.round(economy.debt*1.008));
  if((i+1)%12===0)records.push({year:life.currentYear,age:life.age,balance:economy.balance,debt:economy.debt});
 }
 economy.history=[...(economy.history??[]),...records].slice(-80);
 return {economy,career};
}
function advanceHealth(life,months){
 const health={condition:life.attributes?.health??70,energy:70,stress:20,illnesses:[],history:[],...(life.health??{})};
 const stressDelta=(life.career?.status==="empregado"?1:0)+(life.school?.enrolled?1:0);
 health.stress=clamp(health.stress+Math.floor(months/3)*stressDelta- Math.floor(months/6));
 health.energy=clamp(health.energy+Math.floor(months/3)*(health.stress>70?-2:1));
 health.condition=clamp((life.attributes?.health??70)+(health.energy>35?0:-1)*Math.floor(months/6));
 if(months>=12)health.history=addRecord(health.history,{year:life.currentYear,age:life.age,condition:health.condition,stress:health.stress});
 return health;
}
function advanceSocialLife(life,years,random){
 let characters=(life.characters??[]).map(person=>({...person,memories:[...(person.memories??[])],goals:(person.goals??[]).map(goal=>({...goal}))}));
 const relationships=(life.relationships??[]).map(rel=>({...rel,history:[...(rel.history??[])]}));
 const world=clone(life.world??{});
 const biography=[...(life.biography??[])];
 for(let y=0;y<years;y++){
  for(const person of characters){
   if(!person.alive)continue;
   if(person.age>=95&&random()<0.18){person.alive=false;person.status="falecido";person.memories=addRecord(person.memories,{year:life.currentYear-years+y+1,text:person.name+" morreu; sua ausência altera a dinâmica da família."});biography.push({year:life.currentYear-years+y+1,age:life.age,text:person.name+" morreu.",category:"família"});}
   else if(random()<0.22){const notes=["mudou de objetivo","assumiu uma responsabilidade","iniciou uma amizade","enfrentou uma dificuldade","conquistou algo importante"];person.memories=addRecord(person.memories,{year:life.currentYear-years+y+1,text:person.name+" "+notes[Math.floor(random()*notes.length)]+"."});}
  }
  for(const rel of relationships){const person=characters.find(p=>p.id===rel.characterId);if(person?.alive){const drift=person.personality?.warmth>70?1:person.personality?.warmth<35?-1:0;rel.closeness=clamp(rel.closeness+drift);}}
 }
 return {characters,relationships,world,biography};
}
export function advanceSimulation(previous,next,duration={},random=Math.random){
 const months=Math.max(0,Math.round(duration.months??0)+Math.floor((duration.days??0)/30));
 const years=Math.max(0,next.currentYear-previous.currentYear);
 const base={...next};
 base.lifeStage=getLifeStage(base.age);
 base.school=advanceEducation(base,months);
 const financial=advanceEconomy(base,months);base.economy=financial.economy;base.career=financial.career;
 base.health=advanceHealth(base,months);
 const social=advanceSocialLife(base,years,random);
 base.characters=social.characters;base.relationships=social.relationships;base.world=social.world;base.biography=social.biography;
 base.timeline=addRecord(base.timeline,{year:base.currentYear,age:base.age,stage:base.lifeStage,monthsElapsed:months,summary:months?months+" meses se passaram.":"O tempo avançou."},160);
 return base;
}
export function applyLifeAction(life,action){
 const next=clone(life);
 if(action==="seek-work"){next.career={...next.career,status:"empregado",field:"serviços",position:"primeiro emprego",experience:0};next.economy={...next.economy,income:1800,expenses:1400};}
 if(action==="start-course"){next.career={...next.career,status:"estudante",education:"curso profissionalizante"};next.knowledge=[...(next.knowledge??[]),{id:"vocational-basics",name:"Formação profissional",category:"Educação",depth:1,source:"curso"}];}
 if(action==="rest"){next.health={...next.health,energy:clamp((next.health?.energy??70)+12),stress:clamp((next.health?.stress??20)-10)};}
 return next;
}
