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
        {
          id: "familiar-voice",
          label: "Buscar a voz que parece mais familiar",
          consequence: "Nos primeiros meses, a presença de quem cuida de você se torna uma referência de segurança.",
          memory: "Uma presença familiar",
          effects: { resilience: 2, sociability: 1 }
        },
        {
          id: "quiet-observation",
          label: "Observar em silêncio o que acontece ao redor",
          consequence: "Você passa longos momentos atento aos sons e movimentos da casa.",
          memory: "O mundo observado em silêncio",
          effects: { curiosity: 2 }
        }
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
        {
          id: "seek-contact",
          label: "Aproximar-se das pessoas e buscar contato",
          consequence: "O contato cotidiano se torna parte importante das suas primeiras experiências.",
          memory: "A descoberta da proximidade",
          effects: { sociability: 2 }
        },
        {
          id: "explore-alone",
          label: "Explorar o ambiente no seu próprio ritmo",
          consequence: "Pequenos objetos, sons e movimentos despertam sua atenção.",
          memory: "Pequenas descobertas",
          effects: { curiosity: 2 }
        }
      ]
    };
  }

  return {
    chapter: "INFÂNCIA",
    title: "Um mundo além de casa",
    paragraphs: [
      "A infância começa a ganhar contornos. O mundo deixa de ser apenas aquilo que chega até você: agora existem lugares, rostos e pequenas descobertas.",
      "Cada experiência deixa uma impressão — mesmo quando ninguém percebe."
    ],
    choices: [
      {
        id: "meet-children",
        label: "Aceitar o convite para conhecer outras crianças",
        consequence: "Novas relações começam a surgir, ainda sem que você saiba quais permanecerão.",
        memory: "Um primeiro encontro",
        effects: { sociability: 2, confidence: 1 }
      },
      {
        id: "stay-close",
        label: "Permanecer perto de quem já conhece",
        consequence: "A familiaridade oferece segurança enquanto o mundo cresce ao seu redor.",
        memory: "A segurança do conhecido",
        effects: { resilience: 1, confidence: 1 }
      }
    ]
  };
}
