# A vida em um livro

Simulador de vida narrativo e interativo. Cada vida começa no nascimento e acompanha acontecimentos, escolhas, relações e consequências persistentes.

## Estado atual

**Versão 0.2.0 — núcleo de personagem em construção.** A aplicação possui criação de vida, geração de origem, cenas narrativas, escolhas, memórias, salvamento local e uma ficha ampliada. O modelo de personagem agora separa atributos, personalidade, habilidades e conhecimentos.

Esta versão é uma fundação técnica. Os sistemas de habilidades, conhecimentos, relações e evolução ainda serão conectados gradualmente ao conteúdo jogável; não devem ser interpretados como mecânicas completas.

## Princípios

- A narrativa é o centro da experiência.
- Cada vida começa no nascimento.
- O jogador escolhe apenas o nome; origem e circunstâncias são geradas.
- Atributos, personalidade, habilidades e conhecimentos são domínios separados.
- Personalidade representa tendências mutáveis, não diagnósticos nem rótulos permanentes.
- Escolhas registram memórias, podem alterar atributos e tendências, e podem abrir caminhos de prática e aprendizado.
- Habilidades surgem quando uma atividade é experimentada; prática recorrente desenvolve domínio sem ultrapassar o potencial individual.
- Conhecimentos são registrados por assunto e podem ganhar profundidade com novas experiências.
- O progresso é salvo localmente no dispositivo.
- O MVP não depende de bibliotecas ou APIs pagas.

## Estrutura

- `src/core/attributes.js`: definições e atualização de atributos.
- `src/core/personality.js`: traços e desenvolvimento da personalidade.
- `src/core/skills.js`: estrutura e evolução de habilidades.
- `src/core/knowledge.js`: registro e aprofundamento de conhecimentos.
- `src/core/generation.js`: criação procedural da vida.
- `src/core/state.js`: aplicação de escolhas e progressão.
- `src/core/storage.js`: salvamento e migração de dados.
- `src/core/narrative.js`: cenas e escolhas narrativas.
- `src/ui`: construção das telas.
- `tests`: testes automatizados das regras centrais.

## Executar

Abra `index.html` em um servidor web estático ou publique a raiz do repositório com GitHub Pages. O salvamento usa o armazenamento local do navegador; apagar os dados do site pode apagar a vida salva.

## Testes

Com Node.js 22 ou superior:

```bash
npm test
```

O GitHub Actions executa os testes em pushes para `main` e em pull requests.

## Próximas etapas

1. Validar o fluxo completo no Safari do iPhone.
2. Criar progressão temporal orientada por acontecimentos, não apenas contagem de escolhas.
3. Integrar habilidades e conhecimentos a atividades, oportunidades e consequências.
4. Construir personagens secundários com memória e relações próprias.
5. Desenvolver eventos, biografia e encerramento de vida.
6. Ampliar universos e cenários com coerência sistêmica.
