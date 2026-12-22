import { generateUniverse } from "./universe.js";
export function createWorld(origin,random=Math.random){
 const universe=generateUniverse(random),realistic=universe.rules.realistic,year=origin.year;
 const location=realistic?{city:origin.city,state:origin.state,country:"Brasil"}:{region:universe.setting,worldName:universe.genre};
 return {...universe,era:realistic?"contemporânea":universe.genre,year,location,
 institutions:realistic?["família","comunidade","escola"]:["família","comunidade","instituições locais"],
 events:[],populationSeed:universe.seed,
 history:[{year,event:realistic?"A vida do protagonista começou.":"A vida do protagonista começou em um universo de "+universe.genre.toLowerCase()+"."}]};
}
export function recordWorldEvent(world,event){return {...world,events:[...world.events,event].slice(-200),history:[...world.history,event].slice(-300)};}
export function advanceWorld(world,years=1,random=Math.random){
 if(years<=0)return world;
 const pool=world?.rules?.realistic?["A comunidade local passou por mudanças graduais.","Uma nova geração começou a ocupar espaços na cidade.","Mudanças econômicas alteraram a rotina de algumas famílias.","A cidade recebeu novos moradores e hábitos."]:["Uma disputa local alterou o equilíbrio entre grupos.","Uma descoberta mudou a rotina de parte da população.","Uma tradição foi reinterpretada por uma nova geração.","Uma tensão entre comunidades ganhou força."];
 const additions=Array.from({length:years},(_,i)=>({year:world.year+i+1,event:pool[Math.floor(random()*pool.length)],category:"mundo"}));
 return {...world,year:world.year+years,events:[...world.events,...additions].slice(-200),history:[...world.history,...additions].slice(-300)};
}
