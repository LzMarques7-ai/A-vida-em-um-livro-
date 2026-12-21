# A vida em um livro

Simulador de vida narrativo e interativo. O projeto acompanha uma vida desde o nascimento, com origem gerada proceduralmente, acontecimentos, escolhas e consequências persistentes.

## Estado atual

**Versão 0.1.0 — fundação do protótipo.** A aplicação já possui tela inicial, criação de protagonista, geração de origem, cenas narrativas, escolhas, registro de memórias, visão geral e salvamento local.

## Princípios

- A narrativa é o centro da experiência.
- Cada vida começa no nascimento.
- O jogador escolhe apenas o nome; origem e circunstâncias são geradas.
- Escolhas registram memórias e alteram atributos internos.
- Personalidade, atributos, habilidades e conhecimentos serão sistemas distintos.
- O progresso é salvo localmente no dispositivo.
- O MVP não depende de APIs pagas ou bibliotecas externas.

## Estrutura

- `src/core`: regras, geração, estado, narrativa e persistência.
- `src/ui`: construção das telas e componentes de interface.
- `src/main.js`: inicialização e coordenação da aplicação.
- `src/styles.css`: identidade visual responsiva.

## Executar

Abra `index.html` em um servidor web estático ou publique a raiz do repositório com GitHub Pages. O salvamento usa o armazenamento local do navegador; apagar os dados do site pode apagar a vida salva.

## Próximas etapas

1. Validar o fluxo no Safari do iPhone.
2. Expandir o modelo de personagem e a ficha.
3. Construir relações e memória de personagens secundários.
4. Desenvolver eventos, consequências e passagem de tempo.
5. Criar biografia e encerramento de vida.
6. Ampliar universos e cenários com coerência sistêmica.
