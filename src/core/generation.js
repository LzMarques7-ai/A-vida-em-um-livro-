import { createAttributes } from "./attributes.js";
import { createPersonality } from "./personality.js";
import { ORIGINS, FAMILY_CONTEXTS } from "./constants.js";
import { generateFamily } from "./characters.js";
import { createRelationship } from "./relationships.js";
import { createWorld } from "./world.js";
import { generateIdentity } from "./universe.js";
import { createEducation } from "./education.js";
function choose(items,random=Math.random){return items[Math.min(items.length-1,Math.floor(random()*items.length))];}
function range(min,max,random){return min+Math.floor(random()*(max-min+1));}
function createId(){return globalThis.crypto?.randomUUID?.()??("life-"+Date.now()+"-"+Math.random().toString(36).slice(2,10));}
export function createOrigin(random=Math.random){
 const place=choose(ORIGINS,random),socialClass=choose(place.familyClasses,random),profile=FAMILY_CONTEXTS[socialClass];
 const structure=choose(["nuclear","nuclear","single","extended","blended"],random),resources=range(...profile.resources,random),stability=range(...profile.stability,random);
 const pressure=choose(profile.pressures,random),opportunity=choose(profile.opportunities,random),household=choose(place.housing,random),community=choose(place.community,random);
 const familyDescriptions={nuclear:"Você nasce em uma família com duas figuras parentais na mesma casa.",single:"Você nasce em uma casa organizada principalmente por uma única figura parental.",extended:"Sua criação começa numa família ampliada, com parentes participando da rotina.",blended:"Sua família reúne histórias e vínculos formados em diferentes momentos."};
 return {city:place.city,state:place.state,year:place.year,region:place.region,urban:place.urban,era:place.era,climate:place.climate,socialClass,resources,stability,pressure,opportunity,structure,
 family:profile.description+" "+familyDescriptions[structure],household:household+" "+community,
 context:{socialClass,resources,stability,pressure,opportunity,structure,climate:place.climate,region:place.region}};
}
export function createLife(name,random=Math.random){
 const cleanName=String(name??"").trim();
 if(!cleanName||cleanName.length>32)throw new TypeError("O nome precisa ter entre 1 e 32 caracteres.");
 const origin=createOrigin(random),timestamp=new Date().toISOString(),world=createWorld(origin,random),identity=generateIdentity(world,random);
 const characters=generateFamily(origin.year,random,origin.context),relationships=characters.map(person=>createRelationship(person.id,person.role,range(35,78,random)));
 const context=origin.context,attributes=createAttributes({},random),personality=createPersonality(random);
 const environmentalInfluence={openness:context.resources>65?3:-2,sensitivity:context.stability<40?4:0,sociability:context.structure==="extended"?5:0,persistence:context.pressure==="rotina puxada"?3:0,empathy:context.structure==="extended"?3:1};
 for(const [key,amount] of Object.entries(environmentalInfluence))personality.traits[key]=Math.max(0,Math.min(100,personality.traits[key]+amount));
 return {schemaVersion:5,id:createId(),name:cleanName,birthYear:origin.year,currentYear:origin.year,age:0,
 time:{month:0,day:1,elapsedDays:0},location:world.location,family:origin.family,household:origin.household,
 origin:{...context,city:origin.city,state:origin.state},world,identity,species:identity.species,appearance:identity.appearance,power:identity.power,
 characters,relationships,attributes,personality,skills:[],knowledge:[],memories:[],events:[],pendingEvent:null,lifeStage:"Nascimento",career:{status:"sem profissão",field:null,position:null,experience:0,education:null},economy:{balance:0,income:0,expenses:0,debt:0,history:[]},health:{condition:attributes.health,energy:70,stress:20,illnesses:[],history:[]},timeline:[{year:origin.year,age:0,stage:"Nascimento",summary:"O início de uma nova vida."}],story:{milestonesSeen:[],flags:{},history:[]},school:createEducation(origin.year,random),chapter:1,sceneIndex:0,status:"alive",ending:null,
 biography:[],createdAt:timestamp,updatedAt:timestamp};
}
