export function createWorld(origin,random=Math.random){
 const eras=["contemporânea","contemporânea"];
 return {era:eras[Math.floor(random()*eras.length)],year:origin.year,location:{city:origin.city,state:origin.state,country:"Brasil"},institutions:["família","comunidade","escola"],events:[],populationSeed:Math.floor(random()*1_000_000_000),history:[{year:origin.year,event:"A vida do protagonista começou."}]};
}
export function recordWorldEvent(world,event){return {...world,events:[...world.events,event].slice(-200),history:[...world.history,event].slice(-300)};}
export function advanceWorld(world,years=1,random=Math.random){
 if(years<=0)return world;
 const pool=["A comunidade local passou por mudanças graduais.","Uma nova geração começou a ocupar espaços na cidade.","Mudanças econômicas alteraram a rotina de algumas famílias.","A cidade recebeu novos moradores e hábitos.","Uma instituição local passou por uma transformação."];
 const additions=Array.from({length:years},(_,i)=>({year:world.year+i+1,event:pool[Math.floor(random()*pool.length)],category:"mundo"}));
 return {...world,year:world.year+years,events:[...world.events,...additions].slice(-200),history:[...world.history,...additions].slice(-300)};
}
