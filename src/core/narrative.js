function choice({ id, label, consequence, memory, effects = {}, personalityEffects = {}, practice = [], knowledgeGains = [] }) {
  return { id, label, consequence, memory, effects, personalityEffects, practice, knowledgeGains };
}

export function getScene(life) {
  if (life.memories.length === 0) {
    return {
      chapter: "O COMEÇO",
      title: "O primeiro dia",
      paragraphs: [
        `${life.name} nasceu em ${life.birthYear}, em ${life.location.city}, ${life.location.state}.`,
        `Você chegou a uma família formada por ${life.family}. ${life.household}`,
        "Por enquanto, o mundo é feito de sons, calor, rostos e presenças. Você ainda não entende nada disso. Mas sua história já começou."
      ],
      choices: [
        choice({
          id: "familiar-voice",
          label: "Buscar a voz que parece mais familiar",
          consequence: "Nos primeiros meses, a presença de quem cuida de você se torna uma referência de segurança.",
          memory: "Uma presença familiar",
          effects: { resilience: 2, sociability: 1 },
          personalityEffects: { sensitivity: 1, empathy: 1 }
        }),
        choice({
          id: "quiet-observation",
          label: "Observar em silêncio o que acontece ao redor",
          consequence: "Você passa longos momentos atento aos sons e movimentos da casa.",
          memory: "O mundo observado em silêncio",
          effects: { curiosity: 2, perception: 1 },
          personalityEffects: { openness: 1 }
        })
      ]
    };
  }

  if (life.age < 3) {
    return {
      chapter: "PRIMEIRAS DESCOBERTAS",
      title: "O mundo ganha forma",
      paragraphs: [
        "Os meses passam. A casa ganha novos ritmos ao redor de você. Algumas vozes já parecem familiares; outras surgem e desaparecem.",
        "As pessoas ao seu redor começam a perceber pequenas diferenças no seu jeito de reagir ao mundo. Ainda é cedo para chamar isso de personalidade."
      ],
      choices: [
        choice({
          id: "seek-contact",
          label: "Aproximar-se das pessoas e buscar contato",
          consequence: "O contato cotidiano se torna parte importante das suas primeiras experiências.",
          memory: "A descoberta da proximidade",
          effects: { sociability: 2 },
          personalityEffects: { sociability: 1, empathy: 1 }
        }),
        choice({
          id: "explore-alone",
          label: "Explorar o ambiente no seu próprio ritmo",
          consequence: "Pequenos objetos, sons e movimentos despertam sua atenção.",
          memory: "Pequenas descobertas",
          effects: { curiosity: 2, perception: 1 },
          personalityEffects: { openness: 1, persistence: 1 }
        })
      ]
    };
  }

  return {
    chapter: "INFÂNCIA",
    title: "Um mundo além de casa",
    paragraphs: [
      "A infância começa a ganhar contornos. O mundo deixa de ser apenas aquilo que chega até você: agora existem lugares, rostos e pequenas descobertas.",
      "As experiências começam a se repetir de maneiras diferentes. Algumas despertam interesse; outras exigem paciência. Aos poucos, aquilo que você pratica deixa de ser apenas uma tentativa."
    ],
    choices: [
      choice({
        id: "build-and-discover",
        label: "Montar coisas, desmontar e tentar entender como funcionam",
        consequence: "Entre tentativas e pequenas frustrações, você começa a reconhecer formas, relações e soluções. Nem tudo dá certo, mas a curiosidade encontra motivos para continuar.",
        memory: "Uma tarde de invenções",
        effects: { curiosity: 2, creativity: 1, discipline: 1 },
        personalityEffects: { openness: 1, persistence: 1 },
        practice: [{ id: "problem-solving", name: "Resolução de problemas", domain: "Intelectual", amount: 3 }],
        knowledgeGains: [{ id: "basic-mechanics", name: "Relações entre formas e objetos", category: "Exploração", depth: 1 }]
      }),
      choice({
        id: "draw-and-create",
        label: "Desenhar, inventar histórias e criar algo próprio",
        consequence: "O resultado nem sempre se parece com o que você imaginou. Ainda assim, transformar ideias em algo visível passa a ser uma atividade que você procura repetir.",
        memory: "O primeiro desenho guardado",
        effects: { creativity: 2, confidence: 1 },
        personalityEffects: { openness: 1, sensitivity: 1 },
        practice: [{ id: "visual-art", name: "Expressão visual", domain: "Criativo", amount: 3 }],
        knowledgeGains: [{ id: "visual-expression", name: "Formas e expressão visual", category: "Arte", depth: 1 }]
      }),
      choice({
        id: "play-with-others",
        label: "Participar das brincadeiras e tentar fazer novos amigos",
        consequence: "Você aprende que brincar junto também exige observar, negociar regras e lidar com pequenas discordâncias.",
        memory: "Uma brincadeira em grupo",
        effects: { sociability: 2, confidence: 1 },
        personalityEffects: { sociability: 2, empathy: 1 },
        practice: [{ id: "social-cooperation", name: "Cooperação social", domain: "Social", amount: 3 }],
        knowledgeGains: [{ id: "social-rules", name: "Regras de convivência", category: "Social", depth: 1 }]
      }),
      choice({
        id: "read-and-ask",
        label: "Passar um tempo com livros e fazer perguntas",
        consequence: "Histórias e explicações abrem caminhos para assuntos que você ainda não conhece. Algumas perguntas levam a outras.",
        memory: "Perguntas que não terminavam",
        effects: { intelligence: 1, curiosity: 2 },
        personalityEffects: { openness: 2, persistence: 1 },
        practice: [{ id: "early-literacy", name: "Leitura e linguagem", domain: "Intelectual", amount: 3 }],
        knowledgeGains: [{ id: "language-basics", name: "Linguagem e narrativas", category: "Comunicação", depth: 1 }]
      })
    ]
  };
}
