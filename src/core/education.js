import { createCharacter } from "./characters.js";

const SUBJECTS = ["Língua Portuguesa","Matemática","Ciências","História","Geografia","Arte","Educação Física"];
const TEACHERS = ["Mariana","Roberto","Patrícia","Eduardo","Renata","Fábio","Camila","André"];
const CLASSMATES = ["Ana","Lucas","Beatriz","Gabriel","Sofia","Pedro","Júlia","Rafael","Isabela","Davi","Manuela","Caio"];

const pick=(items,random)=>items[Math.floor(random()*items.length)];
const clamp=(value,min=0,max=100)=>Math.max(min,Math.min(max,Math.round(value)));
const record=(list,item)=>[...(list??[]),item].slice(-100);

export function createEducation(year, random=Math.random) {
  const subjects=SUBJECTS.map((name,index)=>({id:"subject-"+index,name,grade:clamp(48+Math.floor(random()*35)),attendance:90+Math.floor(random()*11),difficulty:35+Math.floor(random()*45)}));
  const teachers=SUBJECTS.slice(0,4).map((subject,index)=>createCharacter({name:pick(TEACHERS,random)+" "+pick(["Silva","Santos","Costa","Oliveira"],random),age:range(27,59,random),role:"professor",relationType:"professor",goals:["acompanhar o desenvolvimento da turma"],random,bornYear:year-35}));
  const classmates=Array.from({length:5},(_,index)=>createCharacter({name:pick(CLASSMATES,random)+" "+pick(["Almeida","Lima","Ribeiro","Souza","Mendes"],random),age:6,role:"colega",relationType:"colega",goals:[pick(["fazer amizades","aprender coisas novas","participar das atividades","ser reconhecido pela turma"],random)],random,bornYear:year-6}));
  return {enrolled:false,grade:0,performance:50,attendance:90,motivation:55,progressMonths:0,subjects,teachers,classmates,exams:[],history:[],status:"fora da escola",schoolName:"Escola da comunidade",startedYear:null,graduated:false,repeatedYears:0};
}

function range(min,max,random){return min+Math.floor(random()*(max-min+1));}

export function applyEducationChoice(school,effects={},year=0,age=0,choiceId="") {
  const next={enrolled:false,grade:0,performance:50,attendance:90,motivation:55,progressMonths:0,subjects:[],teachers:[],classmates:[],exams:[],history:[],status:"fora da escola",schoolName:"Escola da comunidade",startedYear:null,graduated:false,repeatedYears:0,...school,subjects:(school?.subjects??[]).map(item=>({...item})),history:[...(school?.history??[])],exams:[...(school?.exams??[])]};
  if(effects.enroll&&!next.enrolled){next.enrolled=true;next.status="matriculado";next.startedYear=year;next.grade=effects.grade??1;}
  if(effects.grade!==undefined)next.grade=effects.grade;
  for(const key of ["performance","attendance","motivation"])if(effects[key]!==undefined)next[key]=clamp(effects.enroll?effects[key]:(next[key]??0)+effects[key]);
  if(effects.subject){const subject=next.subjects.find(item=>item.id===effects.subject||item.name===effects.subject);if(subject&&effects.subjectGrade!==undefined)subject.grade=clamp(subject.grade+effects.subjectGrade);}
  next.history=record(next.history,{year,age,type:"decisão escolar",choiceId,effects:{...effects}});
  return next;
}

export function advanceEducation(school,age,year,months=0,random=Math.random) {
  const next={enrolled:false,grade:0,performance:50,attendance:90,motivation:55,progressMonths:0,subjects:[],teachers:[],classmates:[],exams:[],history:[],status:"fora da escola",schoolName:"Escola da comunidade",startedYear:null,graduated:false,repeatedYears:0,...school,subjects:(school?.subjects??[]).map(item=>({...item})),teachers:(school?.teachers??[]).map(item=>({...item})),classmates:(school?.classmates??[]).map(item=>({...item})),history:[...(school?.history??[])],exams:[...(school?.exams??[])]};
  if(!next.enrolled||age<6||age>=18||months<=0)return next;
  next.progressMonths=(next.progressMonths??0)+months;
  while(next.progressMonths>=12&&next.grade<12){
    next.progressMonths-=12;
    const average=next.subjects.length?next.subjects.reduce((sum,item)=>sum+item.grade,0)/next.subjects.length:next.performance;
    const exam={year,grade:next.grade,average:Math.round(average),attendance:next.attendance,passed:average>=50&&next.attendance>=70};
    next.exams=record(next.exams,exam);
    if(exam.passed){next.grade++;next.status="aprovado";}else{next.status="recuperação";next.repeatedYears=(next.repeatedYears??0)+1;next.performance=clamp(next.performance-5);}
    next.history=record(next.history,{year,age,type:exam.passed?"aprovação anual":"reprovação e recuperação",grade:next.grade,exam});
  }
  next.performance=clamp(next.subjects.reduce((sum,item)=>sum+item.grade,0)/(next.subjects.length||1));
  const yearsElapsed=Math.floor(months/12);
  if(yearsElapsed>0){next.classmates=next.classmates.map(person=>({...person,age:person.age+yearsElapsed}));next.teachers=next.teachers.map(person=>({...person,age:person.age+yearsElapsed}));}
  for(const subject of next.subjects)subject.grade=clamp(subject.grade+(next.motivation>=60?1:-1)*Math.floor(months/6));
  if(age>=18&&next.grade>=12){next.graduated=true;next.status="formado";}
  return next;
}
