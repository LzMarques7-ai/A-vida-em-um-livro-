function choice(data) { return { duration: { months: 3 }, category: "cotidiano", ...data }; }
function familyChoice(life, person, label, consequence, effects, relationshipEffects) {
  return choice({ id: `family-${person.id}-${label.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`, label, consequence,
    memory: label, effects, relationshipEffects: [{ characterId: person.id, effects: relationshipEffects }] });
}
function buildScene(life) {
  if (life.pendingEvent && !life.pendingEvent.resolved) return {
    chapter: "ACONTECIMENTO", title: life.pendingEvent.title,
    paragraphs: [life.pendingEvent.description, "O que você fizer agora não precisa definir toda a sua vida, mas pode mudar a maneira como este momento será lembrado."],
    choices: life.pendingEvent.consequences ?? []
  };
  const people = (life.characters ?? []).filter(person => person.alive);
  const parent = people.find(person => person.role === "mãe") ?? people[0];
  const sibling = people.find(person => person.role === "irmã" || person.role === "irmão");
  if (life.status === "ended") return {
    chapter: "EPÍLOGO", title: "Uma vida encerrada",
    paragraphs: [`${life.name} viveu ${life.age} anos. Esta história chegou ao fim.`, `Causa registrada: ${life.ending?.cause ?? "não informada"}.`],
    choices: []
  };
  if (life.world?.rules && !life.world.rules.realistic) {
    const system=life.power?.systemName;
    const stage=life.age<3?"PRIMEIROS ANOS":life.age<12?"INFÂNCIA":life.age<18?"ADOLESCÊNCIA":life.age<30?"INÍCIO DA VIDA ADULTA":"VIDA ADULTA";
    const options=[
      choice({id:"explore-world",label:"Explorar o ambiente ao seu redor",consequence:"Você aprende sobre os perigos, os costumes e as possibilidades do lugar onde nasceu.",memory:"Primeiras descobertas do mundo",effects:{curiosity:2,perception:1},duration:{months:3}}),
      choice({id:"learn-culture",label:"Aprender os costumes da sua comunidade",consequence:"As tradições e regras locais começam a influenciar sua visão de mundo.",memory:"Aprendizado cultural",effects:{intelligence:1,sociability:1},duration:{months:4}}),
      choice({id:"train-body",label:"Desenvolver o corpo e a disciplina",consequence:"A prática fortalece coordenação, resistência e constância.",memory:"Primeiro treinamento",effects:{health:2,discipline:2},practice:[{id:"world-training",name:"Treinamento e disciplina",domain:"Físico",amount:4}],duration:{months:4}}),
      choice({id:"study-power",label:system?"Investigar sinais do seu potencial especial":"Estudar conhecimentos úteis deste mundo",consequence:system?"Você começa a observar possíveis manifestações, mas potencial não significa domínio e nenhuma capacidade foi despertada automaticamente.":"O estudo amplia sua compreensão do mundo e pode abrir oportunidades futuras.",memory:"Investigar possibilidades",effects:{curiosity:2,intelligence:1},practice:[{id:"world-lore",name:"Conhecimento do mundo",domain:"Intelectual",amount:4}],powerTraining:Boolean(system&&life.power?.potential>0),duration:{months:4}})
    ];
    return {chapter:stage,title:"Uma existência em "+(life.world.genre??"um mundo desconhecido"),paragraphs:[life.name+" nasceu em "+(life.world.setting??"um lugar ainda sem nome")+", em um universo de "+(life.world.genre??"natureza desconhecida")+".", "Sua espécie é "+(life.species?.name??"desconhecida")+". "+(system?"Este mundo possui o sistema "+system+", mas suas regras, custos e limites ainda precisam ser descobertos.":"Nenhum sistema de poder foi associado a você nesta geração."), "A cultura, as condições de vida e as relações ao seu redor vão influenciar o que você poderá aprender e se tornar."],choices:options};
  }
  if (life.age === 0) return {
    chapter:"PRIMEIROS MESES",
    title:"Tudo ainda é novidade",
    paragraphs:[
      "Os dias são feitos de sensações que você ainda não sabe nomear: luz, sons, fome, aconchego e a presença de quem se aproxima.",
      life.household ?? "A casa começa a reconhecer seus horários e suas necessidades.",
      "Você ainda depende completamente das pessoas ao redor. Por enquanto, sua maneira de responder ao mundo acontece em gestos pequenos."
    ],
    choices:[
      choice({id:"infant-comfort",label:"Procurar aconchego quando alguém se aproxima",consequence:"O contato e a repetição ajudam a reconhecer uma presença familiar.",memory:"O aconchego de uma presença",effects:{resilience:1},relationshipEffects:parent?[{characterId:parent.id,effects:{closeness:3,trust:2,affection:3}}]:[],duration:{months:2}}),
      choice({id:"infant-sounds",label:"Reagir às vozes e aos sons da casa",consequence:"Vozes recorrentes começam a se destacar no meio dos ruídos cotidianos.",memory:"Vozes que começam a ser reconhecidas",effects:{perception:2,curiosity:1},duration:{months:2}}),
      choice({id:"infant-routine",label:"Aos poucos, adaptar-se à rotina de cuidados",consequence:"A repetição de horários, colo e descanso ajuda a construir familiaridade com o ambiente.",memory:"Uma rotina em formação",effects:{resilience:1},duration:{months:3}})
    ]
  };
  if (life.age >= 1 && life.age < 3) return {
    chapter:"PRIMEIRAS DESCOBERTAS",
    title:"O mundo está ao alcance das mãos",
    paragraphs:[
      "Você já reconhece pessoas, lugares e pequenas rotinas. Agora tenta alcançar, repetir e descobrir por conta própria — mesmo quando ainda precisa de ajuda.",
      life.household ?? "A casa acompanha suas primeiras tentativas de independência."
    ],
    choices:[
      choice({id:"toddler-explore",label:"Explorar objetos e lugares conhecidos",consequence:"A curiosidade cresce junto com a percepção do que é seguro e do que ainda exige ajuda.",memory:"Explorar o que está por perto",effects:{curiosity:2,perception:1},duration:{months:2}}),
      choice({id:"toddler-imitate",label:"Imitar alguém da família nas tarefas do dia",consequence:"Repetir gestos simples aproxima você dos hábitos das pessoas com quem convive.",memory:"Aprender observando",effects:{sociability:1,intelligence:1},duration:{months:2}}),
      choice({id:"toddler-play",label:"Brincar perto de outras crianças",consequence:"A presença de outras crianças desperta interesse, mesmo que dividir brinquedos e espaço ainda seja difícil.",memory:"As primeiras brincadeiras compartilhadas",effects:{sociability:2},duration:{months:3}}),
      choice({id:"toddler-communicate",label:"Tentar expressar vontades e frustrações",consequence:"Palavras, gestos e reações começam a ajudar você a ser compreendido.",memory:"Encontrar maneiras de se expressar",effects:{confidence:1,curiosity:1},duration:{months:2}})
    ]
  };
  if (life.age < 3) return {
    chapter: "PRIMEIROS ANOS", title: "O mundo ganha forma",
    paragraphs: [`Você tem ${life.age} ${life.age === 1 ? "ano" : "anos"}. A casa é o primeiro universo que conhece.`, life.household ?? "A rotina da casa começa a ganhar forma ao seu redor.", `Sua família vive em uma condição ${life.origin?.socialClass ?? "ainda desconhecida"}; os recursos e a estabilidade da casa também influenciam as oportunidades que vão surgir.`, "Vozes, gestos e rotinas começam a adquirir significado. As pessoas ao redor também estão aprendendo a cuidar de você."],
    choices: [
      choice({ id:"observe", label:"Observar os sons e movimentos da casa", consequence:"Você passa a reconhecer ritmos e presenças familiares.", memory:"Os primeiros ritmos", effects:{ curiosity:2, perception:2 }, personalityEffects:{ openness:1 }, duration:{months:2} }),
      choice({ id:"seek-comfort", label:"Buscar colo e proximidade quando algo assusta", consequence:"A presença constante de alguém se torna uma referência de segurança.", memory:"Um lugar seguro", effects:{ resilience:2 }, personalityEffects:{ sensitivity:1, empathy:1 }, duration:{months:2} }),
      ...(parent ? [familyChoice(life,parent,"Reconhecer a voz de quem cuida de você","A voz se torna familiar. Pequenas interações ajudam a construir um vínculo que ainda vai mudar muitas vezes.",{sociability:1},{closeness:3,trust:2,affection:3})] : [])
    ]
  };
  if (life.age < 6) return {
    chapter:"INFÂNCIA INICIAL", title:"Pequenas vontades",
    paragraphs:["Agora você tenta fazer mais coisas por conta própria. Nem sempre consegue, e nem sempre aceita ajuda com facilidade.","O cotidiano se constrói em pequenas descobertas, limites e vínculos."],
    choices:[
      choice({id:"build",label:"Montar coisas e descobrir como funcionam",consequence:"Tentativas repetidas começam a transformar curiosidade em método.",memory:"Uma tarde de invenções",effects:{curiosity:2,creativity:1,discipline:1},personalityEffects:{openness:1,persistence:1},practice:[{id:"problem-solving",name:"Resolução de problemas",domain:"Intelectual",amount:3}],knowledgeGains:[{id:"basic-mechanics",name:"Relações entre formas e objetos",category:"Exploração"}]}),
      choice({id:"draw",label:"Desenhar e inventar histórias",consequence:"Você descobre prazer em transformar ideias em algo que outras pessoas podem ver.",memory:"O primeiro desenho guardado",effects:{creativity:2,confidence:1},practice:[{id:"visual-art",name:"Expressão visual",domain:"Criativo",amount:3}],knowledgeGains:[{id:"visual-expression",name:"Formas e expressão visual",category:"Arte"}]}),
      choice({id:"play",label:"Procurar outras crianças para brincar",consequence:"Brincar junto exige negociar regras, dividir espaço e lidar com discordâncias.",memory:"Uma brincadeira em grupo",effects:{sociability:2,confidence:1},personalityEffects:{sociability:2,empathy:1},practice:[{id:"social-cooperation",name:"Cooperação social",domain:"Social",amount:3}]}),
      choice({id:"read",label:"Folhear livros e fazer perguntas",consequence:"Histórias e explicações abrem caminhos para assuntos que você ainda não conhece.",memory:"Perguntas que não terminavam",effects:{intelligence:1,curiosity:2},practice:[{id:"early-literacy",name:"Leitura e linguagem",domain:"Intelectual",amount:3}],knowledgeGains:[{id:"language-basics",name:"Linguagem e narrativas",category:"Comunicação"}]})
    ]
  };
  if (life.age < 12) return {
    chapter:"INFÂNCIA",title:"Um mundo além de casa",
    paragraphs:["A escola, a vizinhança e as amizades ampliam o mundo. Você começa a perceber que cada pessoa enxerga as mesmas situações de um jeito diferente.","Algumas atividades parecem naturais; outras exigem esforço. Nenhuma escolha define sozinha quem você será."],
    choices:[
      choice({id:"study",label:"Dedicar mais tempo a aprender algo difícil",consequence:"O progresso é lento, mas você começa a perceber que esforço e método mudam o resultado.",memory:"Uma dificuldade vencida",effects:{intelligence:2,discipline:2},personalityEffects:{persistence:2},practice:[{id:"learning",name:"Aprendizagem",domain:"Intelectual",amount:4}],duration:{months:6}}),
      choice({id:"sports",label:"Entrar em uma atividade física em grupo",consequence:"Você aprende sobre coordenação, regras e convivência. Nem todo dia é bom, mas o hábito começa a se formar.",memory:"O começo de uma atividade",effects:{health:2,sociability:1},practice:[{id:"team-sports",name:"Esporte coletivo",domain:"Físico",amount:4}],duration:{months:6}}),
      choice({id:"friend",label:"Investir em uma amizade que está surgindo",consequence:"A amizade ganha espaço na rotina. Confiança se constrói com tempo, presença e pequenos gestos.",memory:"Uma amizade em construção",effects:{sociability:1},personalityEffects:{empathy:1},duration:{months:4}}),
      choice({id:"create",label:"Desenvolver um projeto próprio",consequence:"Você aprende a sustentar uma ideia, lidar com erros e decidir o que fazer quando ninguém está orientando.",memory:"Algo que era só seu",effects:{creativity:2,discipline:1},practice:[{id:"creative-projects",name:"Projetos criativos",domain:"Criativo",amount:4}],duration:{months:6}})
    ]
  };
  if (life.age < 18) return {
    chapter:"ADOLESCÊNCIA",title:"Entre o que esperam e o que você quer",
    paragraphs:["As relações ficam mais complexas. O futuro começa a parecer próximo, embora ainda seja difícil saber o que fazer com ele.","Suas escolhas passam a envolver autonomia, pertencimento, responsabilidades e consequências que podem durar anos."],
    choices:[
      choice({id:"academic-path",label:"Levar os estudos a sério e explorar possibilidades",consequence:"Você começa a construir opções para o futuro, embora ainda não saiba qual delas vai escolher.",memory:"Pensar no que vem depois",effects:{intelligence:2,discipline:2},practice:[{id:"research",name:"Pesquisa e estudo",domain:"Intelectual",amount:5}],duration:{months:6}}),
      choice({id:"social-life",label:"Priorizar amizades, experiências e vida social",consequence:"Você amplia seu círculo e aprende a lidar com expectativas, lealdades e conflitos.",memory:"Uma fase de descobertas sociais",effects:{sociability:2},personalityEffects:{sociability:2,openness:1},duration:{months:4}}),
      choice({id:"work",label:"Buscar uma primeira experiência de trabalho",consequence:"A rotina passa a exigir responsabilidade e organização. O contato com o trabalho muda sua relação com dinheiro e tempo.",memory:"O primeiro contato com o trabalho",effects:{discipline:2,confidence:1},practice:[{id:"professional-routine",name:"Rotina profissional",domain:"Prático",amount:4}],duration:{months:6}}),
      choice({id:"identity",label:"Reservar tempo para entender seus próprios interesses",consequence:"Você experimenta caminhos sem precisar transformar cada tentativa em uma decisão definitiva.",memory:"Uma tentativa de se conhecer",effects:{confidence:1,curiosity:2},personalityEffects:{openness:2},duration:{months:3}})
    ]
  };
  if (life.age < 30) return {
    chapter:"INÍCIO DA VIDA ADULTA",title:"Escolhas que começam a pesar",
    paragraphs:["A vida adulta não chega como uma resposta. Ela aparece em compromissos, oportunidades, limites financeiros, relações e decisões que nem sempre podem ser adiadas.","O caminho profissional, afetivo e pessoal começa a ganhar forma — e pode mudar."],
    choices:[
      choice({id:"career",label:"Investir na formação e na carreira",consequence:"Você direciona tempo e energia para construir experiência. As oportunidades não são garantidas, mas sua preparação aumenta.",memory:"Um investimento no futuro",effects:{discipline:2,intelligence:1},practice:[{id:"career-development",name:"Desenvolvimento profissional",domain:"Prático",amount:5}],duration:{months:9}}),
      choice({id:"relationship",label:"Dedicar mais tempo a uma relação importante",consequence:"A proximidade cresce, mas também exige comunicação, disponibilidade e respeito aos limites de cada pessoa.",memory:"Uma relação que pede presença",effects:{sociability:1},personalityEffects:{empathy:1},duration:{months:4}}),
      choice({id:"independence",label:"Buscar independência e organizar a própria rotina",consequence:"Você assume mais decisões cotidianas. A liberdade vem acompanhada de responsabilidades concretas.",memory:"O peso e a liberdade da autonomia",effects:{confidence:2,discipline:2},duration:{months:6}}),
      choice({id:"change",label:"Mudar de direção antes de se acomodar",consequence:"Uma mudança abre possibilidades, mas também cobra adaptação e pode trazer perdas temporárias.",memory:"Uma decisão de mudança",effects:{curiosity:2,resilience:1},personalityEffects:{openness:2},duration:{months:6}})
    ]
  };
  return {
    chapter:"VIDA ADULTA",title:"O que permanece, o que muda",
    paragraphs:["Os anos acumulam consequências. Pessoas mudam, oportunidades aparecem e desaparecem, e decisões antigas continuam influenciando o presente.","A vida não se resume a uma carreira ou a uma relação. Ainda existem caminhos, recomeços e perdas."],
    choices:[
      choice({id:"mentor",label:"Compartilhar experiência com alguém mais jovem",consequence:"O conhecimento que você acumulou ganha outro sentido quando ajuda outra pessoa.",memory:"Algo que foi transmitido",effects:{empathy:1},duration:{months:3}}),
      choice({id:"rebuild",label:"Reorganizar uma parte importante da vida",consequence:"Você revê prioridades e aceita que mudar de rota também é uma forma de seguir adiante.",memory:"Uma reorganização necessária",effects:{resilience:2,confidence:1},duration:{months:6}}),
      choice({id:"community",label:"Se envolver mais com a comunidade",consequence:"Sua rotina passa a incluir pessoas e problemas que vão além do círculo imediato.",memory:"Fazer parte de algo maior",effects:{sociability:1,empathy:1},duration:{months:6}}),
      choice({id:"personal",label:"Retomar um interesse deixado de lado",consequence:"Você descobre que algumas vontades podem esperar anos sem desaparecer completamente.",memory:"Uma vontade reencontrada",effects:{creativity:1,curiosity:1},duration:{months:3}})
    ]
  };
}


// Cada decisão deixa a próxima página diferente: a cena recorda o que acabou
// de acontecer e a ordem das possibilidades muda conforme a trajetória.
export function getScene(life) {
  const scene = buildScene(life);
  if (!scene || !scene.choices?.length || scene.chapter === "EPÍLOGO") return scene;
  const index = Math.max(0, life.sceneIndex ?? 0);
  const offset = index % scene.choices.length;
  const choices = [...scene.choices.slice(offset), ...scene.choices.slice(0, offset)];
  const previous = (life.memories ?? []).at(-1);
  const passage = previous
    ? `Depois de “${previous.title ?? previous.description}”, o cotidiano não parece exatamente igual. O que aconteceu passa a fazer parte da maneira como você enfrenta este novo momento.`
    : "Ainda não existe uma história anterior para orientar suas decisões. Este é o começo.";
  return {
    ...scene,
    title: index === 0 ? scene.title : `${scene.title} · momento ${index + 1}`,
    paragraphs: [...scene.paragraphs, passage],
    choices
  };
}
