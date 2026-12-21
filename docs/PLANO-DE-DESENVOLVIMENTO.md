# Desenvolvimento — A vida em um livro

## Direção

Simulador de vida narrativo, com a história como centro da experiência. Cada vida começa no nascimento; o jogador escolhe apenas o nome. Origem, família, época e circunstâncias são geradas de forma coerente.

## Princípios de implementação

- Construir em módulos pequenos, testáveis e versionados.
- Priorizar narrativa, escolhas e consequências persistentes.
- Manter personalidade, atributos, habilidades e conhecimentos como sistemas distintos.
- Fazer o mundo e os personagens secundários evoluírem independentemente do protagonista.
- Salvar o progresso localmente no primeiro protótipo.
- Não depender de APIs pagas nem de serviços externos para o MVP.
- Não apresentar sistemas parcialmente implementados como mecânicas completas.

## Modelo de personagem

### Atributos
Valores de 0 a 100 que representam condições e capacidades gerais. Cada atributo tem definição própria e pode ser alterado por acontecimentos.

### Personalidade
Traços graduais e mutáveis. O modelo registra tendências atuais, desenvolvimento acumulado e histórico de mudanças. Um traço não é diagnóstico nem determina sozinho o comportamento.

### Habilidades
Competências específicas, com domínio, potencial, prática, origem e datas de desenvolvimento. O domínio não pode ultrapassar o potencial individual.

### Conhecimentos
Conteúdos aprendidos ou descobertos, organizados por categoria, origem e profundidade. Um novo contato com o mesmo conhecimento pode aprofundá-lo em vez de duplicá-lo.

## Etapas

1. Protótipo narrativo e persistência.
2. Modelo estruturado de personagem.
3. Atividades que revelam habilidades e desenvolvem domínio pela prática; conhecimentos que se aprofundam com novas experiências.
4. Personagens secundários e relações.
5. Motor de eventos e consequências.
6. Evolução temporal e biografia.
7. Expansão de universos e testes.

## Estado

O núcleo de personagem foi separado em módulos e integrado à criação, às escolhas e à ficha. Há testes automatizados iniciais para regras centrais. A validação visual e funcional no Safari do iPhone ainda está pendente.
