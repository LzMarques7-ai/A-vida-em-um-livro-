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


// A história precisa produzir acontecimentos diferentes, não apenas reordenar
// os mesmos botões. Cada faixa etária tem pequenos ciclos narrativos próprios.
function followUpScene(life, scene, index) {
  const cycle = index % 3;
  if (cycle === 0) return scene;
  const age = life.age;
  let title = scene.title;
  let paragraphs = [];
  let choices = [];

  if (age === 0) {
    title = cycle === 1 ? "Uma presença que começa a ser familiar" : "Os primeiros sinais de reconhecimento";
    paragraphs = cycle === 1
      ? ["Os dias passam entre cuidados, sono e momentos breves de atenção. Algumas vozes e formas de carinho começam a se tornar familiares.", "Quem cuida de você também ajusta a rotina enquanto aprende a interpretar suas reações."]
      : ["O ambiente já não é inteiramente desconhecido. Sons recorrentes, rostos próximos e pequenas rotinas começam a formar referências.", "Ainda não há palavras, mas suas reações comunicam conforto, curiosidade e desconforto."];
    choices = cycle === 1 ? [
      choice({id:"infant-face",label:"Acompanhar com os olhos um rosto conhecido",consequence:"Você passa a reagir com mais atenção às pessoas que aparecem com frequência.",memory:"Um rosto familiar",effects:{perception:2,sociability:1},duration:{months:2}}),
      choice({id:"infant-response",label:"Responder com sons e movimentos quando falam com você",consequence:"As interações se tornam mais frequentes e ajudam a estabelecer uma troca inicial.",memory:"Uma primeira troca de sons",effects:{sociability:2,curiosity:1},duration:{months:2}}),
      choice({id:"infant-rest",label:"Manter uma rotina tranquila de descanso e cuidado",consequence:"A previsibilidade dos cuidados ajuda a organizar seus primeiros meses.",memory:"Dias de cuidado e descanso",effects:{resilience:1},duration:{months:3}})
    ] : [
      choice({id:"infant-touch",label:"Explorar texturas e objetos colocados perto de você",consequence:"O contato com diferentes objetos amplia suas experiências sensoriais.",memory:"Texturas e descobertas",effects:{perception:2,curiosity:1},duration:{months:2}}),
      choice({id:"infant-voice",label:"Demonstrar animação ao reconhecer uma voz",consequence:"Uma presença recorrente começa a provocar reações mais claras.",memory:"Reconhecer uma voz",effects:{sociability:2},duration:{months:2}}),
      choice({id:"infant-rhythm",label:"Reagir às músicas e aos sons repetidos da casa",consequence:"Ritmos familiares passam a chamar sua atenção e despertar respostas.",memory:"Os sons da casa",effects:{curiosity:2,perception:1},duration:{months:2}})
    ];
  } else if (age < 3) {
    title = cycle === 1 ? "Quase tudo vira descoberta" : "Aprender a fazer sozinho";
    paragraphs = cycle === 1
      ? ["Você começa a antecipar algumas rotinas e demonstra preferência por certos objetos, brincadeiras e pessoas.", "Nem sempre consegue explicar o que quer. Às vezes, um gesto ou uma insistência diz bastante."]
      : ["A vontade de participar cresce. Você tenta repetir tarefas simples, escolher o que quer fazer e imitar quem está por perto.", "A autonomia aparece aos poucos, entre tentativas, limites e ajuda."]
    choices = cycle === 1 ? [
      choice({id:"toddler-choice",label:"Insistir em escolher uma brincadeira",consequence:"Você começa a demonstrar preferências com mais clareza, mesmo quando precisa aceitar limites.",memory:"Uma preferência própria",effects:{confidence:1,curiosity:1},duration:{months:2}}),
      choice({id:"toddler-words",label:"Repetir palavras novas que escuta em casa",consequence:"O vocabulário cresce por repetição e pelas respostas de quem conversa com você.",memory:"Palavras que começam a fazer sentido",effects:{intelligence:1,sociability:1},duration:{months:2}}),
      choice({id:"toddler-help",label:"Tentar participar de uma tarefa simples",consequence:"Você aprende observando e recebendo ajuda para fazer pequenas coisas.",memory:"Ajudar do seu jeito",effects:{discipline:1,confidence:1},duration:{months:3}})
    ] : [
      choice({id:"toddler-imaginary",label:"Inventar uma brincadeira com objetos comuns",consequence:"A imaginação transforma objetos familiares em novas possibilidades.",memory:"Uma brincadeira inventada",effects:{creativity:2,curiosity:1},duration:{months:2}}),
      choice({id:"toddler-social",label:"Se aproximar de uma criança que está brincando",consequence:"Você experimenta dividir atenção e espaço com alguém da sua idade.",memory:"Uma aproximação na brincadeira",effects:{sociability:2},duration:{months:2}}),
      choice({id:"toddler-boundary",label:"Reagir quando alguém interrompe o que está fazendo",consequence:"As pessoas ao redor começam a reconhecer suas preferências e a ensinar limites.",memory:"Aprender a lidar com limites",effects:{resilience:1,confidence:1},duration:{months:2}})
    ];
  } else if (age < 6) {
    title = cycle === 1 ? "Uma pequena novidade na rotina" : "O mundo começa a ter regras";
    paragraphs = cycle === 1
      ? ["Uma atividade, uma pessoa ou um lugar começa a ocupar mais espaço nos seus dias. Você passa a reconhecer o que gosta e o que evita.", "As brincadeiras também revelam como você reage quando algo não acontece como esperava."]
      : ["Você percebe que nem todo lugar funciona do mesmo jeito. Existem combinados, horários e outras crianças com vontades próprias.", "Aos poucos, aprende a negociar, esperar e expressar o que sente."]
    choices = cycle === 1 ? [
      choice({id:"preschool-friend",label:"Tentar se aproximar de uma criança da turma",consequence:"Uma convivência repetida pode se transformar em amizade, ainda que comece de forma tímida.",memory:"Uma nova aproximação",effects:{sociability:2},duration:{months:3}}),
      choice({id:"preschool-curious",label:"Fazer perguntas sobre algo que chamou sua atenção",consequence:"Uma pergunta leva a outra e amplia seu interesse pelo ambiente.",memory:"Uma pergunta importante",effects:{curiosity:2,intelligence:1},duration:{months:2}}),
      choice({id:"preschool-play",label:"Criar uma brincadeira usando o que tem por perto",consequence:"Você exercita imaginação e aprende a transformar recursos simples em diversão.",memory:"Inventar uma brincadeira",effects:{creativity:2},duration:{months:2}})
    ] : [
      choice({id:"preschool-rules",label:"Tentar seguir os combinados de uma brincadeira",consequence:"Você começa a entender como regras ajudam um grupo a brincar junto.",memory:"As primeiras regras compartilhadas",effects:{discipline:1,sociability:1},duration:{months:3}}),
      choice({id:"preschool-frustration",label:"Pedir ajuda quando algo não dá certo",consequence:"Você experimenta uma forma de lidar com frustração sem abandonar a atividade.",memory:"Aprender a pedir ajuda",effects:{resilience:1,confidence:1},duration:{months:2}}),
      choice({id:"preschool-family",label:"Contar à família algo que aconteceu no dia",consequence:"Conversar sobre o cotidiano ajuda a organizar lembranças e fortalecer vínculos.",memory:"Contar sobre o dia",effects:{sociability:1,confidence:1},duration:{months:2}})
    ];
  } else if (age < 12) {
    title = cycle === 1 ? "Entre a escola e as amizades" : "Descobrir onde você se encaixa";
    paragraphs = cycle === 1
      ? ["A rotina começa a ter compromissos mais claros. Na escola, algumas matérias despertam interesse; outras exigem paciência.", "Fora da sala, amizades e pequenos conflitos também ensinam sobre convivência."]
      : ["Você passa a comparar suas habilidades com as das outras crianças, mas percebe que cada pessoa tem seu próprio ritmo.", "Um comentário, uma atividade ou uma amizade pode mudar a maneira como você vê a si mesmo."]
    choices = cycle === 1 ? [
      choice({id:"school-subject",label:"Se dedicar a uma matéria que despertou curiosidade",consequence:"O interesse faz você procurar respostas além do que foi pedido na aula.",memory:"Uma matéria que chamou atenção",effects:{intelligence:2,curiosity:1},practice:[{id:"school-learning",name:"Aprendizagem escolar",domain:"Intelectual",amount:3}],duration:{months:4}}),
      choice({id:"school-team",label:"Participar de uma atividade em grupo",consequence:"Você aprende a colaborar e a lidar com opiniões diferentes.",memory:"Fazer parte de um grupo",effects:{sociability:2},duration:{months:3}}),
      choice({id:"school-hobby",label:"Experimentar um passatempo fora da escola",consequence:"Um interesse novo passa a ocupar parte do seu tempo livre.",memory:"Um novo passatempo",effects:{creativity:1,curiosity:2},duration:{months:3}})
    ] : [
      choice({id:"school-conflict",label:"Conversar depois de um desentendimento com um colega",consequence:"Você tenta compreender o outro lado sem fingir que nada aconteceu.",memory:"Uma conversa depois do conflito",effects:{empathy:1,confidence:1},duration:{months:2}}),
      choice({id:"school-challenge",label:"Tentar novamente uma atividade em que teve dificuldade",consequence:"A repetição ajuda a perceber o que precisa ser ajustado para melhorar.",memory:"Tentar mais uma vez",effects:{discipline:2,resilience:1},duration:{months:3}}),
      choice({id:"school-family",label:"Dividir com alguém de confiança uma preocupação",consequence:"Falar sobre o que incomoda pode trazer apoio e novas perspectivas.",memory:"Compartilhar uma preocupação",effects:{confidence:1,resilience:1},duration:{months:2}})
    ];
  } else if (age < 18) {
    title = cycle === 1 ? "Pressões, expectativas e vontade própria" : "Nem todo mundo espera a mesma coisa de você";
    paragraphs = cycle === 1
      ? ["As cobranças começam a se acumular: escola, futuro, amizades e a necessidade de descobrir o que realmente importa.", "Nem sempre é fácil separar suas vontades das expectativas das pessoas próximas."]
      : ["Uma conversa ou experiência recente faz você reconsiderar uma opinião. Algumas relações se aproximam; outras ficam mais distantes.", "O futuro parece urgente em certos dias e distante em outros."]
    choices = cycle === 1 ? [
      choice({id:"teen-exam",label:"Organizar os estudos para uma prova ou objetivo próximo",consequence:"Você transforma uma preocupação ampla em tarefas menores e mais possíveis.",memory:"Preparar-se para um objetivo",effects:{discipline:2,intelligence:1},duration:{months:2}}),
      choice({id:"teen-boundaries",label:"Conversar sobre um limite que precisa ser respeitado",consequence:"Você tenta afirmar sua autonomia sem ignorar as consequências da conversa.",memory:"Defender um limite",effects:{confidence:2},duration:{months:2}}),
      choice({id:"teen-friend",label:"Dar atenção a uma amizade que anda distante",consequence:"Uma iniciativa pode reaproximar vocês ou deixar mais claro que a relação mudou.",memory:"Procurar uma amizade",effects:{sociability:1,empathy:1},duration:{months:2}})
    ] : [
      choice({id:"teen-future",label:"Pesquisar caminhos de estudo ou trabalho",consequence:"Você começa a conhecer possibilidades concretas sem precisar decidir tudo agora.",memory:"Investigar o próprio futuro",effects:{curiosity:2,intelligence:1},duration:{months:3}}),
      choice({id:"teen-identity",label:"Experimentar um interesse que ainda não conhece bem",consequence:"A experiência amplia suas referências e pode revelar uma afinidade inesperada.",memory:"Experimentar algo novo",effects:{openness:1,creativity:1},duration:{months:3}}),
      choice({id:"teen-rest",label:"Reservar um tempo para descansar da pressão",consequence:"Você reconhece que descanso também faz parte de sustentar responsabilidades.",memory:"Um intervalo necessário",effects:{resilience:1,health:1},duration:{months:2}})
    ];
  } else if (age < 30) {
    title = cycle === 1 ? "A vida prática começa a cobrar respostas" : "Um caminho ainda em construção";
    paragraphs = cycle === 1
      ? ["Trabalho, estudo, dinheiro e relações disputam espaço na rotina. Nem sempre dá para avançar em tudo ao mesmo tempo.", "Uma decisão pequena pode reorganizar os próximos meses."]
      : ["Você começa a perceber o custo real de algumas escolhas. O que parecia simples exige tempo, consistência e, às vezes, abrir mão de outra coisa.", "Ainda há espaço para mudar de direção."]
    choices = cycle === 1 ? [
      choice({id:"adult-budget",label:"Rever gastos e prioridades do mês",consequence:"Você ganha uma visão mais concreta do que pode assumir e do que precisa esperar.",memory:"Reorganizar as prioridades",effects:{discipline:2},duration:{months:2}}),
      choice({id:"adult-skill",label:"Aprender algo que pode ampliar suas oportunidades",consequence:"O aprendizado não garante uma mudança imediata, mas cria uma possibilidade real.",memory:"Investir em uma habilidade",effects:{intelligence:1,curiosity:1},duration:{months:4}}),
      choice({id:"adult-relationship",label:"Ter uma conversa honesta com alguém próximo",consequence:"A conversa pode aproximar vocês ou revelar diferenças que estavam sendo evitadas.",memory:"Uma conversa necessária",effects:{confidence:1,empathy:1},duration:{months:2}})
    ] : [
      choice({id:"adult-opportunity",label:"Avaliar uma oportunidade antes de aceitá-la",consequence:"Você considera ganhos, custos e impactos na rotina antes de se comprometer.",memory:"Ponderar uma oportunidade",effects:{intelligence:1,discipline:1},duration:{months:2}}),
      choice({id:"adult-health",label:"Retomar um cuidado pessoal que ficou de lado",consequence:"Pequenas mudanças ajudam a recuperar uma rotina mais sustentável.",memory:"Retomar um cuidado",effects:{health:1,resilience:1},duration:{months:2}}),
      choice({id:"adult-change",label:"Considerar uma mudança na direção que está seguindo",consequence:"Você começa a avaliar o que ainda faz sentido e o que já não combina com seus objetivos.",memory:"Questionar o próprio caminho",effects:{curiosity:1,confidence:1},duration:{months:3}})
    ];
  } else {
    title = cycle === 1 ? "O tempo também muda as prioridades" : "O que vale a pena preservar";
    paragraphs = cycle === 1
      ? ["As responsabilidades e os vínculos acumulados tornam algumas decisões mais delicadas. O que você escolhe agora também afeta outras pessoas.", "Experiência ajuda, mas não elimina dúvidas."]
      : ["Algumas prioridades perderam força; outras se tornaram indispensáveis. O passado oferece referências, não respostas prontas.", "Ainda é possível aprender, reparar relações e começar algo diferente."]
    choices = cycle === 1 ? [
      choice({id:"later-family",label:"Aproximar-se de alguém da família",consequence:"Você abre espaço para uma convivência que talvez tenha ficado em segundo plano.",memory:"Reaproximar-se da família",effects:{empathy:1,sociability:1},duration:{months:3}}),
      choice({id:"later-mentor",label:"Compartilhar uma experiência com alguém mais jovem",consequence:"Uma experiência antiga ganha novo significado quando pode ajudar outra pessoa.",memory:"Transmitir experiência",effects:{empathy:2},duration:{months:3}}),
      choice({id:"later-project",label:"Retomar um projeto pessoal adiado",consequence:"Você volta a dedicar tempo a algo que continua tendo significado.",memory:"Retomar um projeto",effects:{creativity:1,discipline:1},duration:{months:4}})
    ] : [
      choice({id:"later-health",label:"Reavaliar hábitos e cuidar da saúde",consequence:"Você passa a prestar atenção ao que sustenta seu bem-estar no cotidiano.",memory:"Cuidar do próprio ritmo",effects:{health:2,resilience:1},duration:{months:3}}),
      choice({id:"later-community",label:"Participar de algo importante para a comunidade",consequence:"Sua experiência se conecta a pessoas e necessidades além do círculo familiar.",memory:"Contribuir com a comunidade",effects:{sociability:1,empathy:1},duration:{months:4}}),
      choice({id:"later-reflect",label:"Registrar histórias e lembranças da própria vida",consequence:"Ao organizar suas lembranças, você percebe como acontecimentos antigos continuam presentes.",memory:"Revisitar a própria trajetória",effects:{intelligence:1,creativity:1},duration:{months:2}})
    ];
  }
  return { ...scene, title, paragraphs, choices };
}

// Marcos de vida: transições reais, com contexto e decisões que deixam registro.
const LIFE_MILESTONES = [
  { age: 4, id: "preschool-entry", chapter: "PRIMEIRA INFÂNCIA", title: "Um lugar novo para descobrir", paragraphs: ["A rotina começa a sair de casa. Pela primeira vez, você passa a conviver regularmente com outras crianças e adultos que não fazem parte da família.", "A entrada na educação infantil pode despertar curiosidade, insegurança ou resistência. A forma como a família acompanha essa mudança também importa."], choices: (life, person) => [
    choice({id:"milestone-preschool-confidence",label:"Explorar os brinquedos e observar as outras crianças",consequence:"Você começa a reconhecer o espaço e a entender como as brincadeiras funcionam. A adaptação acontece no seu ritmo.",memory:"Os primeiros dias na educação infantil",effects:{curiosity:2,perception:1},relationshipEffects:person?[{characterId:person.id,effects:{trust:2,closeness:1}}]:[],storyEffects:{milestone:"preschool-entry",flags:{preschool:"adaptação gradual"}},duration:{months:2}}),
    choice({id:"milestone-preschool-support",label:"Ficar perto de quem está cuidando de você até se sentir seguro",consequence:"Você procura uma referência conhecida enquanto observa o ambiente. A confiança pode crescer com a repetição e o acolhimento.",memory:"Buscar segurança no primeiro ambiente escolar",effects:{resilience:1},relationshipEffects:person?[{characterId:person.id,effects:{closeness:3,trust:2}}]:[],storyEffects:{milestone:"preschool-entry",flags:{preschool:"adaptação acompanhada"}},duration:{months:2}}),
    choice({id:"milestone-preschool-social",label:"Tentar brincar com uma criança que chamou sua atenção",consequence:"Uma primeira aproximação pode virar uma amizade, mas dividir brinquedos e espaço ainda exige aprendizado.",memory:"A primeira aproximação na escola",effects:{sociability:2,confidence:1},storyEffects:{milestone:"preschool-entry",flags:{preschool:"aproximação social"}},duration:{months:2}})
  ]},
  { age: 6, id: "primary-school-entry", chapter: "VIDA ESCOLAR", title: "O primeiro dia de aula", paragraphs: ["A escola passa a fazer parte da sua rotina. Há uma sala nova, uma professora, colegas que você ainda não conhece e atividades que exigem atenção de outro jeito.", "Aprender a ler, escrever, esperar sua vez e conviver com a turma será um processo. Nem todo começo é fácil."], choices: (life, person) => [
    choice({id:"milestone-school-curiosity",label:"Fazer perguntas e se envolver nas atividades",consequence:"Sua curiosidade chama atenção e ajuda a transformar a sala em um lugar de descobertas. Você começa a construir uma relação ativa com o aprendizado.",memory:"O começo da vida escolar",effects:{curiosity:2,intelligence:1},practice:[{id:"school-learning",name:"Aprendizagem escolar",domain:"Intelectual",amount:4}],storyEffects:{milestone:"primary-school-entry",flags:{school:"participativo"}},schoolEffects:{enroll:true,grade:1,performance:60,attendance:92,motivation:65},duration:{months:3}}),
    choice({id:"milestone-school-friend",label:"Tentar conhecer alguém da sua turma",consequence:"Você encontra uma primeira oportunidade de amizade. A escola começa a ser também um espaço de convivência.",memory:"Conhecer os primeiros colegas",effects:{sociability:2},relationshipEffects:person?[{characterId:person.id,effects:{closeness:1}}]:[],storyEffects:{milestone:"primary-school-entry",flags:{school:"foco nas amizades"}},schoolEffects:{enroll:true,grade:1,performance:55,attendance:90,motivation:72},duration:{months:3}}),
    choice({id:"milestone-school-shy",label:"Observar a turma antes de se aproximar",consequence:"Você prefere entender como aquele ambiente funciona antes de participar. A adaptação pode ser mais reservada, sem significar falta de capacidade.",memory:"Observar antes de participar",effects:{perception:2,resilience:1},storyEffects:{milestone:"primary-school-entry",flags:{school:"adaptação reservada"}},schoolEffects:{enroll:true,grade:1,performance:58,attendance:88,motivation:58},duration:{months:3}})
  ]},
  { age: 11, id: "middle-school-transition", chapter: "FIM DA INFÂNCIA", title: "A escola começa a mudar", paragraphs: ["As matérias ficam mais exigentes e as relações entre colegas ganham novas camadas. Você percebe que já não é tratado como uma criança pequena, mas ainda está descobrindo como lidar com essa mudança.", "O que você construiu nos primeiros anos de escola pode ajudar — ou mostrar onde ainda precisa de apoio."], choices: () => [
    choice({id:"milestone-middle-study",label:"Criar um jeito próprio de organizar os estudos",consequence:"Você começa a desenvolver autonomia para lidar com tarefas mais difíceis.",memory:"Aprender a estudar com autonomia",effects:{discipline:2,intelligence:1},practice:[{id:"study-method",name:"Métodos de estudo",domain:"Intelectual",amount:4}],storyEffects:{milestone:"middle-school-transition",flags:{study:"método próprio"}},duration:{months:3}}),
    choice({id:"milestone-middle-social",label:"Dar mais atenção às amizades e à convivência",consequence:"Você aprende a reconhecer afinidades, diferenças e os primeiros conflitos mais complexos.",memory:"Novas relações na escola",effects:{sociability:2,empathy:1},storyEffects:{milestone:"middle-school-transition",flags:{social:"amizades em formação"}},duration:{months:3}}),
    choice({id:"milestone-middle-help",label:"Pedir ajuda numa matéria em que está com dificuldade",consequence:"Reconhecer uma dificuldade permite procurar apoio antes que ela se transforme numa barreira maior.",memory:"Pedir ajuda para aprender",effects:{confidence:1,resilience:2},storyEffects:{milestone:"middle-school-transition",flags:{study:"apoio procurado"}},duration:{months:2}})
  ]},
  { age: 15, id: "secondary-school-entry", chapter: "ADOLESCÊNCIA", title: "Um novo ciclo: ensino médio", paragraphs: ["Você entra em uma etapa em que o conteúdo escolar se aprofunda e as conversas sobre futuro começam a aparecer com mais frequência.", "Ainda não é necessário ter todas as respostas. Mas escolhas sobre estudo, interesses e convivência começam a abrir alguns caminhos e deixar outros para depois."], choices: () => [
    choice({id:"milestone-secondary-academic",label:"Investir nas matérias e pensar em continuar estudando",consequence:"Você começa a construir uma base para processos seletivos e formações futuras.",memory:"Começar a pensar no caminho acadêmico",effects:{intelligence:2,discipline:1},practice:[{id:"academic-study",name:"Estudo acadêmico",domain:"Intelectual",amount:4}],storyEffects:{milestone:"secondary-school-entry",flags:{future:"interesse acadêmico"}},schoolEffects:{grade:10,performance:3,motivation:4},duration:{months:3}}),
    choice({id:"milestone-secondary-vocational",label:"Conhecer cursos técnicos e profissões",consequence:"Você descobre possibilidades práticas de formação e começa a relacionar interesses com o mundo do trabalho.",memory:"Conhecer caminhos profissionais",effects:{curiosity:2,confidence:1},practice:[{id:"career-exploration",name:"Exploração profissional",domain:"Prático",amount:3}],storyEffects:{milestone:"secondary-school-entry",flags:{future:"exploração profissional"}},schoolEffects:{grade:10,motivation:5},duration:{months:3}}),
    choice({id:"milestone-secondary-balance",label:"Tentar equilibrar escola, amizades e interesses pessoais",consequence:"Você procura uma rotina que não seja definida apenas pelas cobranças externas.",memory:"Buscar equilíbrio na adolescência",effects:{resilience:1,sociability:1},storyEffects:{milestone:"secondary-school-entry",flags:{future:"equilíbrio pessoal"}},schoolEffects:{grade:10,attendance:2,motivation:5},duration:{months:3}})
  ]},
  { age: 18, id: "adult-transition", chapter: "INÍCIO DA VIDA ADULTA", title: "A vida depois da escola", paragraphs: ["A etapa escolar regular chega ao fim para muita gente, mas isso não significa que exista um único caminho correto. Faculdade, curso técnico, trabalho, um período de preparação ou combinações entre eles são possibilidades diferentes.", "As condições financeiras, os vínculos e as experiências acumuladas influenciam o que está ao seu alcance agora."], choices: (life) => [
    choice({id:"milestone-adult-university",label:"Tentar entrar em uma faculdade ou formação superior",consequence:"Você direciona energia para uma formação mais longa. O caminho exige planejamento, tempo e, dependendo das condições da família, recursos.",memory:"Considerar o ensino superior",effects:{intelligence:1,discipline:2},careerEffects:{status:"estudante",education:"ensino superior",field:"a definir",position:"estudante"},practice:[{id:"higher-education-preparation",name:"Preparação para ensino superior",domain:"Intelectual",amount:4}],storyEffects:{milestone:"adult-transition",flags:{path:"ensino superior"}},duration:{months:3}}),
    choice({id:"milestone-adult-work",label:"Procurar o primeiro emprego e ganhar independência",consequence:"Você começa a buscar renda e experiência profissional. O trabalho pode trazer autonomia, mas também novas responsabilidades.",memory:"Buscar o primeiro emprego",effects:{confidence:1,discipline:2},careerEffects:{status:"empregado",field:"serviços",position:"primeiro emprego",experience:0},economyEffects:{income:1800,expenses:1400},practice:[{id:"work-readiness",name:"Preparação profissional",domain:"Prático",amount:4}],storyEffects:{milestone:"adult-transition",flags:{path:"trabalho"}},duration:{months:3}}),
    choice({id:"milestone-adult-course",label:"Fazer um curso técnico ou profissionalizante",consequence:"Você escolhe uma formação mais direcionada ao desenvolvimento de competências para o trabalho.",memory:"Escolher uma formação profissional",effects:{curiosity:1,discipline:1},careerEffects:{status:"estudante",education:"curso técnico",field:"a definir",position:"estudante de curso técnico"},practice:[{id:"vocational-training",name:"Formação profissional",domain:"Prático",amount:4}],storyEffects:{milestone:"adult-transition",flags:{path:"formação profissional"}},duration:{months:3}}),
    choice({id:"milestone-adult-plan",label:"Tirar um período para planejar o próximo passo",consequence:"Você evita decidir por pressão e usa esse tempo para entender possibilidades e limites reais.",memory:"Planejar a transição para a vida adulta",effects:{perception:1,resilience:1},storyEffects:{milestone:"adult-transition",flags:{path:"planejamento"}},duration:{months:2}})
  ]}
];

function milestoneScene(life) {
  const story = life.story ?? { milestonesSeen: [] };
  const milestone = LIFE_MILESTONES.find(item => item.age <= life.age && !story.milestonesSeen?.includes(item.id));
  if (!milestone) return null;
  const person = (life.characters ?? []).find(item => item.alive && (item.role === "mãe" || item.role === "pai")) ?? (life.characters ?? []).find(item => item.alive);
  return { chapter: milestone.chapter, title: milestone.title, paragraphs: milestone.paragraphs, choices: milestone.choices(life, person) };
}

// Rotina escolar persistente: matrícula, série, desempenho e frequência.
function schoolScene(life) {
  const school = life.school;
  if (!school?.enrolled || life.age < 6 || life.age >= 18) return null;
  const highSchool = life.age >= 15;
  const gradeName = highSchool
    ? `${Math.min(3, Math.max(1, school.grade - 9))}º ano do ensino médio`
    : `${Math.min(9, Math.max(1, school.grade))}º ano do ensino fundamental`;
  const performance = school.performance ?? 60;
  const attendance = school.attendance ?? 90;
  const low = performance < 42 || attendance < 65;
  const high = performance >= 78 && attendance >= 85;
  let title, paragraphs, choices;
  if (low) {
    title = performance < 42 ? "As matérias estão ficando para trás" : "As faltas começam a pesar";
    paragraphs = [
      `Você está no ${gradeName}. Algumas dificuldades estão se acumulando e já aparecem no seu desempenho escolar.`,
      performance < 42 ? "As notas baixas mostram que alguma coisa precisa mudar. Pode ser falta de base, dificuldade de concentração, pouco apoio ou uma rotina que não está funcionando." : "A frequência caiu e acompanhar o conteúdo ficou mais difícil. A escola começa a cobrar uma presença mais regular.",
      "Ainda há tempo para reagir, mas ignorar o problema pode comprometer sua passagem de ano."
    ];
    choices = [
      choice({id:"school-recovery-study",label:"Montar uma rotina de recuperação e estudar um pouco todos os dias",consequence:"Você passa a enfrentar as dificuldades por partes. O progresso exige constância, mas suas chances de recuperar o conteúdo aumentam.",memory:"Começar a recuperar o desempenho escolar",effects:{discipline:2,intelligence:1},practice:[{id:"school-learning",name:"Aprendizagem escolar",domain:"Intelectual",amount:5}],schoolEffects:{performance:12,attendance:4,motivation:5},duration:{months:2}}),
      choice({id:"school-recovery-help",label:"Conversar com um professor ou responsável e pedir apoio",consequence:"Você deixa de tentar resolver tudo sozinho. O apoio pode ajudar a identificar a dificuldade e organizar uma recuperação.",memory:"Pedir apoio para melhorar na escola",effects:{confidence:1,resilience:2},schoolEffects:{performance:8,attendance:2,motivation:8},duration:{months:2}}),
      choice({id:"school-recovery-ignore",label:"Tentar seguir normalmente sem mudar sua rotina",consequence:"Você evita lidar com a pressão agora, mas as dificuldades podem continuar se acumulando.",memory:"Adiar os problemas escolares",effects:{resilience:1},schoolEffects:{performance:-5,motivation:-4},duration:{months:2}})
    ];
  } else if (high) {
    title = "Você está encontrando seu ritmo na escola";
    paragraphs = [
      `No ${gradeName}, seu desempenho está consistente e a frequência acompanha a rotina.`,
      "Isso não significa que tudo seja fácil. Algumas matérias ainda exigem esforço, mas você já encontrou maneiras de aprender e cumprir suas responsabilidades.",
      "Você pode aprofundar um interesse, ampliar a convivência ou assumir um desafio maior."
    ];
    choices = [
      choice({id:"school-advanced-study",label:"Se aprofundar na matéria de que mais gosta",consequence:"Você vai além do conteúdo obrigatório e começa a desenvolver um interesse mais sólido por uma área.",memory:"Aprofundar um interesse escolar",effects:{intelligence:2,curiosity:2},practice:[{id:"school-specialization",name:"Aprofundamento acadêmico",domain:"Intelectual",amount:5}],schoolEffects:{performance:4,motivation:5},duration:{months:3}}),
      choice({id:"school-peer-support",label:"Ajudar um colega que está com dificuldade",consequence:"Explicar um assunto faz você organizar melhor o próprio conhecimento e fortalece uma relação de confiança.",memory:"Ajudar alguém a aprender",effects:{empathy:1,sociability:1},relationshipEffects:(life.characters??[]).filter(p=>p.alive&&p.role==="colega").slice(0,1).map(p=>({characterId:p.id,effects:{closeness:3,trust:2}})),schoolEffects:{performance:2,motivation:3},duration:{months:2}}),
      choice({id:"school-club",label:"Participar de um projeto, clube ou atividade extracurricular",consequence:"A escola passa a ser também um espaço para experimentar interesses e conhecer pessoas com afinidades parecidas.",memory:"Participar de uma atividade extracurricular",effects:{creativity:1,sociability:2},practice:[{id:"extracurricular",name:"Atividades extracurriculares",domain:"Social",amount:4}],schoolEffects:{motivation:4},duration:{months:3}})
    ];
  } else {
    title = highSchool ? "A rotina do ensino médio" : "Um período comum na escola";
    paragraphs = [
      `Você está no ${gradeName}. As aulas, tarefas e avaliações já fazem parte da sua rotina.`,
      "Há matérias em que você se sente mais seguro e outras que exigem mais dedicação. As relações com colegas e professores também influenciam como você vive essa etapa.",
      `Seu desempenho atual está em ${performance}/100 e sua frequência em ${attendance}/100. Esses indicadores mudam conforme suas decisões.`
    ];
    choices = [
      choice({id:"school-homework",label:"Priorizar tarefas e revisar o conteúdo das aulas",consequence:"Você consolida o que aprendeu e desenvolve uma rotina de estudo. O resultado aparece aos poucos, não de uma hora para outra.",memory:"Dedicar tempo às tarefas escolares",effects:{intelligence:1,discipline:2},practice:[{id:"school-learning",name:"Aprendizagem escolar",domain:"Intelectual",amount:4}],schoolEffects:{performance:7,attendance:1,motivation:2},duration:{months:2}}),
      choice({id:"school-friends",label:"Passar o intervalo com colegas e fortalecer amizades",consequence:"A convivência ajuda a construir vínculos e torna a escola mais acolhedora, embora nem sempre seja simples lidar com grupos.",memory:"Fortalecer amizades na escola",effects:{sociability:2},schoolEffects:{motivation:2},duration:{months:2}}),
      choice({id:"school-activity",label:"Experimentar uma atividade ou projeto da escola",consequence:"Você descobre um interesse que não aparece necessariamente nas matérias tradicionais.",memory:"Experimentar uma atividade escolar",effects:{curiosity:1,creativity:1},practice:[{id:"school-projects",name:"Projetos escolares",domain:"Criativo",amount:4}],schoolEffects:{motivation:3,performance:2},duration:{months:3}}),
      choice({id:"school-rest",label:"Organizar melhor o descanso para não se sobrecarregar",consequence:"Você tenta equilibrar estudo, sono e lazer. Uma rotina sustentável também faz parte de aprender.",memory:"Equilibrar escola e descanso",effects:{health:1,resilience:1},schoolEffects:{attendance:2,motivation:3},duration:{months:2}})
    ];
  }
  return {chapter:highSchool?"ENSINO MÉDIO":"ENSINO FUNDAMENTAL",title,paragraphs,choices};
}

// Cada decisão avança para um momento narrativo diferente dentro da mesma
// fase da vida. O ciclo é determinístico e não depende de aleatoriedade.
export function getScene(life) {
  const milestone = milestoneScene(life);
  if (milestone) return milestone;
  if (life.pendingEvent && !life.pendingEvent.resolved) return buildScene(life);
  const school = schoolScene(life);
  if (school) return school;
  const scene = buildScene(life);
  if (!scene || !scene.choices?.length || scene.chapter === "EPÍLOGO") return scene;
  const index = Math.max(0, life.sceneIndex ?? 0);
  const progressed = followUpScene(life, scene, index);
  const previous = (life.memories ?? []).at(-1);
  const passage = previous
    ? `Depois de “${previous.title ?? previous.description}”, o cotidiano não parece exatamente igual. O que aconteceu passa a fazer parte da maneira como você enfrenta este novo momento.`
    : "Ainda não existe uma história anterior para orientar suas decisões. Este é o começo.";
  return {
    ...progressed,
    title: index === 0 ? progressed.title : progressed.title,
    paragraphs: [...progressed.paragraphs, passage]
  };
}
