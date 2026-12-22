export const WORLD_GENRES = [
["realista","Contemporâneo realista","realista",["human"],[],["cidades atuais","comunidades rurais"]],
["historico","Histórico","historico",["human"],["martial","alchemy","spirit"],["reinos históricos","repúblicas antigas"]],
["alternate-history","História alternativa","historico",["human"],["technology","psychic"],["impérios divergentes","nações industrializadas"]],
["medieval-fantasy","Fantasia medieval","fantasia",["human","elf","dwarf","orc","halfling","fae"],["arcane","elemental","rune","divine","alchemy"],["reinos feudais","cidades muradas"]],
["high-fantasy","Alta fantasia","fantasia",["human","elf","dwarf","dragonkin","fae","beastfolk"],["arcane","elemental","divine","spirit","summoning"],["continentes mágicos","reinos ancestrais"]],
["dark-fantasy","Fantasia sombria","fantasia",["human","orc","undead","demon","beastfolk"],["necromancy","curse","blood","spirit","pact"],["territórios amaldiçoados","reinos em ruína"]],
["oriental-fantasy","Fantasia oriental","fantasia",["human","dragonkin","spirit","beastfolk","fae"],["cultivation","qi","martial","spirit"],["dinastias","monastérios"]],
["mythic","Mitológico","fantasia",["human","giant","fae","spirit","beastfolk"],["divine","cosmic","spirit","pact"],["domínios divinos","terras lendárias"]],
["supernatural","Sobrenatural","sobrenatural",["human","vampire","werefolk","ghost","demon"],["psychic","blood","curse","shadow","spirit"],["cidades veladas","sociedades secretas"]],
["cosmic-horror","Horror cósmico","horror",["human","spirit","beastfolk","synthetic"],["cosmic","psychic","dimensional","curse"],["fronteiras desconhecidas","colônias isoladas"]],
["gothic-horror","Horror gótico","horror",["human","vampire","undead","ghost"],["blood","necromancy","curse","pact"],["cidades antigas","vilarejos enevoados"]],
["post-apocalyptic","Pós-apocalíptico","distopia",["human","mutant","cyborg","beastfolk"],["mutation","adaptation","technology","symbiosis"],["zonas de ruína","assentamentos"]],
["dystopian","Distópico","distopia",["human","cyborg","mutant"],["technology","psychic","mutation"],["estados de vigilância","cidades segregadas"]],
["cyberpunk","Cyberpunk","ficcao",["human","cyborg","android","mutant"],["cybernetic","nanotech","psychic","technology"],["megacidades","zonas corporativas"]],
["steampunk","Steampunk","ficcao",["human","android","synthetic","elf"],["technology","alchemy","rune","enchantment"],["cidades a vapor","colônias industriais"]],
["dieselpunk","Dieselpunk","ficcao",["human","cyborg","android"],["technology","cybernetic","alchemy"],["metrópoles industriais","frentes de guerra"]],
["science-fiction","Ficção científica","ficcao",["human","alien","android","cyborg","synthetic"],["technology","nanotech","genetic","psychic"],["colônias planetárias","estações orbitais"]],
["space-opera","Space opera","ficcao",["human","alien","synthetic","cyborg","beastfolk"],["cosmic","technology","psionic","dimensional"],["federações estelares","impérios galácticos"]],
["biopunk","Biopunk","ficcao",["human","mutant","cyborg","synthetic","plantfolk"],["genetic","mutation","symbiosis","adaptation"],["laboratórios vivos","cidades orgânicas"]],
["solarpunk","Solarpunk","ficcao",["human","synthetic","beastfolk","plantfolk"],["technology","symbiosis","adaptation","elemental"],["ecocidades","comunidades regenerativas"]],
["superhero","Super-heróis","superpoder",["human","mutant","alien","cyborg","beastfolk"],["mutation","psychic","cosmic","genetic","technology"],["metrópoles","cidades protegidas"]],
["cultivation","Artes marciais e cultivação","fantasia",["human","beastfolk","dragonkin","spirit"],["cultivation","qi","martial","blood","spirit"],["seitas","reinos marciais"]],
["monster-world","Mundo de monstros","fantasia",["beastfolk","dragonkin","mutant","plantfolk","giant"],["mutation","elemental","symbiosis","adaptation"],["ecossistemas selvagens","territórios de caça"]],
["exploration","Exploração e aventura","aventura",["human","elf","dwarf","alien","beastfolk","synthetic"],["rune","alchemy","technology","elemental"],["arquipélagos","fronteiras desconhecidas"]],
["hybrid","Híbrido e autoral","hibrido",["human","elf","orc","alien","mutant","spirit","cyborg","beastfolk"],["arcane","technology","mutation","psychic","spirit"],["mundos em formação","civilizações singulares"]]
].map(([id,name,kind,species,systems,settings])=>({id,name,kind,species,systems,settings}));

export const POWER_SYSTEMS = [
["arcane","Magia arcana"],["elemental","Magia elemental"],["rune","Runas e inscrições"],["ritual","Rituais"],["divine","Poder divino"],["necromancy","Necromancia"],["summoning","Invocação"],["alchemy","Alquimia"],["enchantment","Encantamento"],["spirit","Energia espiritual"],["qi","Energia interna"],["cultivation","Cultivação"],["martial","Técnicas marciais"],["aura","Aura"],["psychic","Poderes psíquicos"],["psionic","Energia psônica"],["temporal","Manipulação temporal"],["dimensional","Manipulação espacial"],["cosmic","Energia cósmica"],["blood","Poder sanguíneo"],["curse","Maldições"],["pact","Pactos e contratos"],["shadow","Manipulação de sombras"],["mutation","Mutação"],["genetic","Engenharia genética"],["adaptation","Adaptação evolutiva"],["symbiosis","Simbiose"],["technology","Tecnologia avançada"],["cybernetic","Cibernética"],["nanotech","Nanotecnologia"]
].map(([id,name])=>({id,name,description:`Sistema de capacidades baseado em ${name.toLowerCase()}, com regras, custos, compatibilidades e limites próprios.`}));

export const SPECIES = [
["human","Humano","human"],["elf","Élfico","humanoid"],["dwarf","Anão","humanoid"],["orc","Orc","humanoid"],["halfling","Pequenino","humanoid"],["fae","Feérico","mystic"],["dragonkin","Dracônico","humanoid"],["beastfolk","Povo-fera","beastfolk"],["giant","Gigante","humanoid"],["vampire","Vampírico","altered"],["werefolk","Metamorfo","altered"],["undead","Renascido","undead"],["demon","Infernal","mystic"],["ghost","Espectral","spirit"],["alien","Extraterrestre","alien"],["android","Androide","artificial"],["cyborg","Ciborgue","artificial"],["mutant","Mutante","altered"],["plantfolk","Fitomorfo","organic"],["synthetic","Sintético","artificial"]
].map(([id,name,kind])=>({id,name,kind}));

const APPEARANCE = {
human:{height:[145,205],build:["esguia","mediana","atlética","robusta"],skin:["clara","oliva","morena","escura"],eyes:["castanhos","azuis","verdes","cinzentos"],hair:["preto","castanho","loiro","ruivo"]},
humanoid:{height:[125,220],build:["esguia","compacta","atlética","robusta"],skin:["pálida","acobreada","acinzentada","oliva","avermelhada"],eyes:["âmbar","verdes","dourados","escuros"],hair:["preto","prateado","castanho","branco"]},
mystic:{height:[130,210],build:["etérea","esguia","robusta"],skin:["perolada","azulada","violeta","pálida"],eyes:["luminosos","dourados","violeta"],hair:["prateado","azul","negro"]},
hybrid:{height:[120,225],build:["ágil","atlética","robusta"],skin:["variada","marcada por padrões","terrosa"],eyes:["âmbar","dourados","variados"],hair:["variado","escuro","claro"]},
altered:{height:[140,220],build:["assimétrica","atlética","robusta"],skin:["variada","marcada","pálida"],eyes:["intensos","âmbar","escuros"],hair:["variado","escuro","raro"]},
undead:{height:[140,210],build:["delgada","rígida","preservada"],skin:["pálida","acinzentada","descolorida"],eyes:["opacos","luminosos","escuros"],hair:["raro","branco","escuro"]},
spirit:{height:[130,210],build:["etérea","translúcida"],skin:["translúcida","brumosa","luminosa"],eyes:["sem íris","brilhantes"],hair:["flutuante","ausente","luminoso"]},
alien:{height:[90,280],build:["alongada","compacta","simétrica","assimétrica"],skin:["iridescente","azulada","verde","mineral"],eyes:["multifacetados","negros","luminosos"],hair:["filamentos","cristas","ausente"]},
artificial:{height:[130,230],build:["mecânica","sintética","modular"],skin:["polímero","metal escovado","material sintético"],eyes:["lentes azuis","sensores âmbar","ópticos escuros"],hair:["fibra sintética","ausente","personalizado"]},
organic:{height:[100,230],build:["fibrosa","flexível","robusta"],skin:["vegetal","casca","folhagem"],eyes:["verdes","âmbar","luminosos"],hair:["musgo","folhas","filamentos"]}
};
const pick=(a,r)=>a[Math.min(a.length-1,Math.floor(r()*a.length))];
const integer=(min,max,r)=>min+Math.floor(r()*(max-min+1));
export function generateUniverse(random=Math.random){
 const genre=pick(WORLD_GENRES,random),species=pick(genre.species.map(id=>SPECIES.find(s=>s.id===id)).filter(Boolean),random);
 const systemPool=genre.systems.map(id=>POWER_SYSTEMS.find(s=>s.id===id)).filter(Boolean);
 const system=systemPool.length&&genre.kind!=="realista"&&random()<0.68?pick(systemPool,random):null;
 return {id:genre.id,genre:genre.name,genreId:genre.id,kind:genre.kind,setting:pick(genre.settings,random),seed:integer(100000,999999999,random),speciesAvailable:genre.species,systemAvailable:genre.systems,
 powerSystem:system?{...system,rarity:random()<0.15?"raro":random()<0.35?"incomum":"comum"}:null,
 rules:{realistic:genre.kind==="realista",magic:genre.systems.some(id=>["arcane","elemental","rune","divine","spirit","qi","cultivation"].includes(id)),technology:["ficcao","distopia"].includes(genre.kind)||genre.id==="steampunk"||genre.id==="cyberpunk",supernatural:["sobrenatural","horror","fantasia"].includes(genre.kind)}};
}
export function generateIdentity(world,random=Math.random){
 const pool=(world?.speciesAvailable??["human"]).map(id=>SPECIES.find(s=>s.id===id)).filter(Boolean),species=pick(pool.length?pool:[SPECIES[0]],random),profile=APPEARANCE[species.kind]??APPEARANCE.human;
 const appearance={heightCm:integer(...profile.height,random),build:pick(profile.build,random),skin:pick(profile.skin,random),eyes:pick(profile.eyes,random),hair:pick(profile.hair,random),distinctiveFeature:pick(["uma pequena cicatriz","marcas naturais discretas","uma diferença sutil na íris","nenhuma marca especialmente notável","padrões incomuns na pele"],random)};
 const system=world?.powerSystem,hasPotential=Boolean(system)&&random()<0.62,aptitude=hasPotential?integer(20,95,random):0;
 return {species,appearance,power:{systemId:system?.id??null,systemName:system?.name??null,aptitude,potential:hasPotential?integer(Math.max(aptitude,40),100,random):0,mastery:0,practice:0,energy:100,strain:0,abilities:[],awakened:false}};
}

const POWER_PATHS = {
 arcane:["Percepção de mana","Faísca arcana","Barreira instável"],elemental:["Sentir um elemento","Manifestação elemental","Projeção elemental"],
 rune:["Leitura rúnica","Inscrição simples","Selo de contenção"],ritual:["Preparar círculo","Ritual menor","Canalização ritual"],
 divine:["Oração responsiva","Bênção menor","Proteção consagrada"],necromancy:["Sentir ecos","Toque de vitalidade","Vínculo espectral"],
 summoning:["Reconhecer presença","Chamado menor","Vínculo de invocação"],alchemy:["Identificar reagentes","Mistura estável","Transmutação simples"],
 enchantment:["Sentir propriedades","Encantamento menor","Imbuir objeto"],spirit:["Percepção espiritual","Comunicação breve","Canalização espiritual"],
 qi:["Sentir o fluxo interno","Respiração concentrada","Pulso de energia"],cultivation:["Circulação inicial","Fortalecimento interno","Avanço de estágio"],
 martial:["Postura fundamental","Técnica encadeada","Golpe refinado"],aura:["Perceber a própria aura","Expandir presença","Reforço de aura"],
 psychic:["Percepção ampliada","Impulso mental","Contato telepático"],psionic:["Foco psônico","Pulso psônico","Campo de força"],
 temporal:["Perceber distorções","Atraso momentâneo","Âncora temporal"],dimensional:["Sentir fronteiras","Dobra curta","Passagem dimensional"],
 cosmic:["Percepção cósmica","Canalização mínima","Pulso cósmico"],blood:["Sentir herança","Controle sanguíneo","Ressonância vital"],
 curse:["Identificar maldição","Marca menor","Vínculo de maldição"],pact:["Perceber contrato","Pacto menor","Cláusula vinculante"],
 shadow:["Fundir-se à penumbra","Moldar sombra","Passo sombrio"],mutation:["Manifestação inicial","Controle da mutação","Adaptação ativa"],
 genetic:["Mapear traço","Ativar expressão","Aprimoramento dirigido"],adaptation:["Resposta adaptativa","Resistência adquirida","Adaptação acelerada"],
 symbiosis:["Perceber simbionte","Cooperação básica","Ação compartilhada"],technology:["Operar interface","Dispositivo especializado","Integração tecnológica"],
 cybernetic:["Diagnóstico de implante","Controle neural","Sincronização total"],nanotech:["Comando de nanites","Reparo localizado","Reconfiguração de matéria"]
};
export function trainPower(power,random=Math.random){
 if(!power?.systemId||power.potential<=0)return {power,unlocked:null,reason:"Sem aptidão identificada."};
 const practice=(power.practice??0)+1,energy=Math.max(0,(power.energy??100)-12),strain=(power.strain??0)+Math.max(1,Math.round(10-power.aptitude/12));
 const mastery=Math.min(power.potential,Math.max(power.mastery??0,Math.floor(practice*4+power.aptitude*.08)));
 const path=POWER_PATHS[power.systemId]??["Manifestação inicial","Controle básico","Técnica avançada"];
 const threshold=[1,4,9].find(n=>practice===n),index=power.abilities?.length??0;
 let unlocked=null;
 if(threshold&&index<path.length&&random()<Math.min(.95,.35+power.aptitude/150+practice*.025)){
  unlocked={id:power.systemId+"-"+(index+1),name:path[index],level:1,mastery:0,description:"Uma manifestação inicial; eficácia e segurança dependem de prática, contexto e domínio."};
 }
 return {power:{...power,practice,energy,strain,mastery,awakened:Boolean((power.abilities?.length??0)+(unlocked?1:0)),abilities:unlocked?[...(power.abilities??[]),unlocked]:[...(power.abilities??[])]},unlocked,reason:unlocked?"Uma capacidade começou a se manifestar.":"A prática avançou, mas nenhuma nova capacidade se manifestou desta vez."};
}
