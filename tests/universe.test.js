import test from "node:test";
import assert from "node:assert/strict";
import { WORLD_GENRES, POWER_SYSTEMS, SPECIES, generateUniverse, generateIdentity, trainPower } from "../src/core/universe.js";
import { createLife } from "../src/core/generation.js";

test("catálogo inicial contém 25 gêneros, 30 sistemas e 20 espécies",()=>{
 assert.equal(WORLD_GENRES.length,25);
 assert.equal(new Set(WORLD_GENRES.map(item=>item.id)).size,25);
 assert.equal(POWER_SYSTEMS.length,30);
 assert.equal(new Set(POWER_SYSTEMS.map(item=>item.id)).size,30);
 assert.equal(SPECIES.length,20);
 assert.equal(new Set(SPECIES.map(item=>item.id)).size,20);
});
test("todos os sistemas de poder referenciados pelos gêneros existem",()=>{
 const ids=new Set(POWER_SYSTEMS.map(item=>item.id));
 for(const genre of WORLD_GENRES) for(const system of genre.systems) assert.ok(ids.has(system),genre.id+" referencia sistema inexistente "+system);
});
test("todos os gêneros referenciam espécies existentes",()=>{
 const ids=new Set(SPECIES.map(item=>item.id));
 for(const genre of WORLD_GENRES) for(const species of genre.species) assert.ok(ids.has(species),genre.id+" referencia espécie inexistente "+species);
});
test("universo realista não concede sistema fantástico de poderes",()=>{
 const realistic=WORLD_GENRES.find(item=>item.id==="realista");
 assert.equal(realistic.systems.length,0);
});
test("identidade gerada respeita espécies disponíveis no universo",()=>{
 const world=generateUniverse(()=>0.5);
 const identity=generateIdentity(world,()=>0.5);
 assert.ok(world.speciesAvailable.includes(identity.species.id));
 assert.ok(identity.appearance.heightCm>=90&&identity.appearance.heightCm<=280);
 assert.ok(identity.power.aptitude>=0&&identity.power.aptitude<=95);
});
test("nova vida contém universo, espécie, aparência e potencial",()=>{
 const life=createLife("Teste",()=>0.5);
 assert.equal(life.schemaVersion,5);
 assert.ok(life.world.genre);
 assert.ok(life.species.id);
 assert.ok(life.appearance.heightCm);
 assert.ok(life.power);
 assert.equal(life.power.mastery,0);
});

test("cada gênero possui espécies distintas e catálogo íntegro",()=>{
 for(const genre of WORLD_GENRES) assert.equal(new Set(genre.species).size,genre.species.length,genre.id+" contém espécies repetidas");
 assert.equal(new Set(WORLD_GENRES.map(item=>item.id)).size,25);
});
test("treinamento pode desbloquear uma capacidade sem conceder domínio automático",()=>{
 const result=trainPower({systemId:"arcane",aptitude:95,potential:90,mastery:0,practice:0,energy:100,strain:0,abilities:[]},()=>0);
 assert.equal(result.power.practice,1);
 assert.ok(result.power.mastery<=result.power.potential);
 assert.equal(result.unlocked.name,"Percepção de mana");
});
