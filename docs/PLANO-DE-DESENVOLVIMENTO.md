# Plano de desenvolvimento — A vida em um livro

## Visão de produto

Simulador de vida narrativo, procedural e persistente. A história é o centro da experiência. A pessoa jogadora escolhe apenas o nome; o mundo determina origem, família, época e circunstâncias. Cada vida começa no nascimento, é independente e termina com um epílogo. Não há continuação jogável automática por descendentes.

## Regras invioláveis

1. Causa e consequência precisam ser proporcionais e temporalmente coerentes.
2. Durações são representadas por calendário, não por uma regra fixa de cliques.
3. Uma pena, doença, mudança ou crise não encerra a vida por si só.
4. Encerramento de vida exige evento e estado explícitos.
5. O arquivo é opt-in: apenas vidas escolhidas são preservadas.
6. Personagens secundários e mundo evoluem sem depender da presença constante do protagonista.
7. Personalidade, atributos, habilidades e conhecimentos são sistemas separados.
8. O protagonista não é o centro do universo; o mundo deve ter existência própria.
9. A interface prioriza narrativa e leitura; a ficha é uma janela secundária.
10. Sem dependência de APIs pagas para o núcleo.

## Sistemas implementados na Beta 0.3

- Geração de origem e núcleo familiar.
- Personagens com idade, traços, objetivos, progresso e memórias autônomas.
- Relações com proximidade, confiança, afeto, tensão e histórico.
- Tempo contínuo em dias/meses/anos.
- Progressão narrativa por etapas de vida.
- Atributos, personalidade, habilidades e conhecimentos.
- Memórias e biografia.
- Histórico do mundo por ano.
- Arquivo manual de vidas.
- Migração de saves para schema v3.
- Testes automatizados iniciais.

## Lacunas para a beta pública

### Simulação
- Calendário de acontecimentos com duração real e consequências encadeadas.
- Educação, carreira, economia, moradia, saúde, leis, instituições e cultura.
- Relações complexas, amizades, conflitos, romances, família e reputação.
- Personagens centrais, recorrentes e população de fundo.
- Eventos mundiais independentes e consequências locais.
- Morte com causas, risco e contexto, sem aleatoriedade punitiva.

### Narrativa
- Biblioteca de cenas e eventos muito maior, com variação contextual.
- Escolhas de 2 a 6 alternativas, com efeitos imediatos, futuros, indiretos e ocultos.
- Cenas cinematográficas em marcos importantes e resumo inteligente no cotidiano.
- Biografia final, legado, epílogo e arquivo consultável.
- Evitar repetição, clichês e escolhas sem consequência.

### Universos
- Primeiro consolidar universo realista contemporâneo.
- Depois criar arquitetura para universos históricos, fantasia, futurista, distópico, sobrenatural, híbrido e autoral.
- Cada universo deve ter leis, geografia, civilizações, história e regras coerentes.

### Produto e UX
- Interface de leitura imersiva e visual editorial, não genérica.
- Estado da vida e fase/ano sempre claros.
- Ficha detalhada acessível sem tirar a narrativa do centro.
- Layout responsivo, acessível e validado no Safari do iPhone.
- Autosave da vida ativa; arquivo histórico apenas por decisão explícita.
- GitHub Pages, instalação PWA e testes em dispositivo real.

## Estado

Beta 0.3 está em branch separada beta-0.3. Ainda precisa de execução confirmada dos testes, revisão visual no iPhone e expansão de conteúdo antes de ser considerada beta pública estável.
