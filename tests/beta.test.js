import test from "node:test";
import assert from "node:assert/strict";
import { createLife, createOrigin } from "../src/core/generation.js";
import { applyChoice, endLife } from "../src/core/state.js";
import { archiveLife } from "../src/core/archive.js";
import { advanceTime } from "../src/core/time.js";
import { changeRelationship } from "../src/core/relationships.js";

test("vida beta nasce com família, pessoas e vínculos independentes",()=>{
 const life=createLife("Lia",()=>0.5);
 assert.equal(life.schemaVersion,3);
 assert.ok(life.characters.length>=2);
 assert.equal(life.relationships.length,life.characters.length);
 assert.equal(life.status,"alive");
});
test("tempo avança por duração da escolha, não por número fixo de cliques",()=>{
 const life=createLife("Lia");
 const next=applyChoice(life,{id:"passage",label:"Passar seis meses",duration:{months:6}});
 assert.equal(next.age,0);
 assert.equal(next.time.month,6);
 const later=applyChoice(next,{id:"passage2",label:"Mais seis meses",duration:{months:6}});
 assert.equal(later.age,1);
 assert.equal(later.currentYear,life.currentYear+1);
});
test("escolha altera vínculo sem modificar estado anterior",()=>{
 const life=createLife("Lia");
 const person=life.characters[0];
 const next=applyChoice(life,{id:"visit",label:"Visitar",relationshipEffects:[{characterId:person.id,effects:{closeness:8,trust:4}}]});
 const rel=next.relationships.find(x=>x.characterId===person.id);
 assert.equal(rel.closeness,life.relationships[0].closeness+8);
 assert.equal(life.relationships[0].closeness,rel.closeness-8);
});
test("prisão ou crise não encerra vida automaticamente; encerramento é explícito",()=>{
 const life=createLife("Lia");
 const next=applyChoice(life,{id:"sentence",label:"Receber uma pena",consequence:"Você recebeu uma pena de três anos.",duration:{months:36}});
 assert.equal(next.age,3);
 assert.equal(next.status,"alive");
 assert.equal(endLife(next,"causa natural").status,"ended");
});
test("arquivo só recebe vida quando a função de arquivamento é chamada",()=>{
 const life=createLife("Lia");
 assert.equal(archiveLife([],life).length,1);
 assert.equal(archiveLife(archiveLife([],life),life).length,1);
});
test("tempo preserva passagem de meses sem arredondar para anos prematuramente",()=>{
 const life=createLife("Lia");
 const next=advanceTime(life,{months:11});
 assert.equal(next.age,0);
 assert.equal(next.time.month,11);
});

test("origens geradas possuem contextos coerentes e diferentes",()=>{
 const first=createOrigin(()=>0.1);
 const second=createOrigin(()=>0.9);
 assert.ok(first.city && first.socialClass && first.structure);
 assert.ok(first.resources>=0 && first.resources<=100);
 assert.ok(first.stability>=0 && first.stability<=100);
 assert.notEqual(first.city,second.city);
 assert.notEqual(first.socialClass,second.socialClass);
});
test("estrutura familiar sorteada é respeitada pelos personagens gerados",()=>{
 const life=createLife("Lia",()=>0.5);
 assert.equal(life.characters.filter(person=>person.role==="mãe"||person.role==="pai").length,1);
 assert.equal(life.origin.structure,"single");
});
