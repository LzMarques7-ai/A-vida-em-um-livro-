# A vida em um livro

Simulador de vida narrativo e procedural. Cada vida começa no nascimento e acompanha escolhas, relações, acontecimentos e consequências persistentes.

## Beta 0.3 — sistemas integrados em evolução

Esta beta integra uma primeira fatia jogável mais ampla:
- criação procedural de origem e núcleo familiar;
- personagens secundários com idade, personalidade, objetivos, progresso e memórias próprias;
- relações com proximidade, confiança, afeto, tensão e histórico;
- calendário contínuo por dias e meses, sem envelhecimento artificial por contagem de cliques;
- capítulos narrativos por fase da vida: primeiros anos, infância, adolescência, início da vida adulta e vida adulta;
- atributos, personalidade, habilidades e conhecimentos como sistemas separados;
- biografia e memórias da vida;
- mundo com histórico independente que avança com os anos;
- arquivo manual: somente vidas escolhidas pelo jogador são preservadas no arquivo;
- migração de saves anteriores para o schema v3;
- PWA com cache dos módulos principais.

## Princípios que não podem ser quebrados

- A narrativa é o centro da experiência; a ficha é uma janela de consulta.
- O jogador escolhe apenas o nome. Origem, família e circunstâncias são geradas.
- Cada vida é independente. Não existe continuação jogável automática por filhos ou netos.
- Uma consequência precisa respeitar a duração e a lógica do acontecimento. Uma pena de três anos altera o calendário, mas não encerra a vida.
- Morte e encerramento são estados explícitos, nunca consequência arbitrária de uma escolha comum.
- O arquivo não guarda vidas automaticamente; o jogador escolhe quais preservar.
- Atributos, personalidade, habilidades e conhecimentos são domínios diferentes.
- Talento não equivale a domínio. Habilidades precisam de prática e têm potencial individual.
- Personagens secundários têm objetivos, memórias e progressão própria; não existem apenas para reagir ao protagonista.
- O mundo não deve parar quando o protagonista não está no centro de um acontecimento.
- Não depender de serviços ou APIs pagos para o núcleo.

## Executar e testar

Abra index.html em um servidor web estático ou publique a raiz do repositório com GitHub Pages. O salvamento da vida ativa e o arquivo usam armazenamento local do navegador.

Com Node.js 22 ou superior, execute: npm test.

## Limitações conhecidas desta beta

Esta é uma beta de sistemas e fluxo, não o simulador final completo. A geração familiar ainda usa um conjunto pequeno de nomes e estruturas; a simulação autônoma de pessoas e mundo é deliberadamente leve; eventos históricos, economia, carreira, saúde, educação, relacionamentos complexos, consequências de longo prazo e finais ainda precisam de conteúdo e regras mais profundos. O catálogo de universos ainda não foi implementado. O Safari/iPhone e a publicação ainda precisam de validação real.
