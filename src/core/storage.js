import { STORAGE_KEY } from "./constants.js";
import { createAttributes } from "./attributes.js";
import { createPersonality } from "./personality.js";
import { createWorld } from "./world.js";
import { generateIdentity } from "./universe.js";
export const ARCHIVE_KEY = "a-vida-em-um-livro:archive:v1";

function enrichLife(parsed) {
 const origin=parsed.origin??{};
 const baseOrigin={year:parsed.birthYear??2005,city:parsed.location?.city??"Cidade não registrada",state:parsed.location?.state??"",...origin};
 const world=parsed.world?.genre?parsed.world:createWorld(baseOrigin);
 const identity=parsed.identity?.species?parsed.identity:generateIdentity(world);
 return {...parsed,schemaVersion:5,world,identity,species:parsed.species??identity.species,appearance:parsed.appearance??identity.appearance,power:parsed.power??identity.power,
  location:world.rules?.realistic?(parsed.location?.city?parsed.location:world.location):world.location,
  origin:{...origin,city:origin.city??baseOrigin.city,state:origin.state??baseOrigin.state},
  attributes:parsed.attributes??createAttributes(),personality:parsed.personality??createPersonality(),
  time:parsed.time??{month:0,day:1,elapsedDays:0},characters:Array.isArray(parsed.characters)?parsed.characters:[],
  relationships:Array.isArray(parsed.relationships)?parsed.relationships:[],skills:Array.isArray(parsed.skills)?parsed.skills:[],
  knowledge:Array.isArray(parsed.knowledge)?parsed.knowledge:[],memories:Array.isArray(parsed.memories)?parsed.memories:[],
  events:Array.isArray(parsed.events)?parsed.events:[],biography:Array.isArray(parsed.biography)?parsed.biography:[],status:parsed.status??"alive"};
}
export function loadLife() {
 try {
  const parsed=JSON.parse(localStorage.getItem(STORAGE_KEY)??"null");
  if(!parsed||![1,2,3,4,5].includes(parsed.schemaVersion))return null;
  const migrated=enrichLife(parsed);
  if(parsed.schemaVersion!==5)localStorage.setItem(STORAGE_KEY,JSON.stringify(migrated));
  return migrated;
 } catch { return null; }
}
export function saveLife(life){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(life));return true;}catch{return false;}}
export function deleteLife(){try{localStorage.removeItem(STORAGE_KEY);return true;}catch{return false;}}
export function loadArchive(){try{const value=JSON.parse(localStorage.getItem(ARCHIVE_KEY)??"[]");return Array.isArray(value)?value:[];}catch{return [];}}
export function saveArchive(archive){try{localStorage.setItem(ARCHIVE_KEY,JSON.stringify(archive));return true;}catch{return false;}}
