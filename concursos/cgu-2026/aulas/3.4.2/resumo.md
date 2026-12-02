# 3.4.2 Testes e qualidade

## 1. Testes unitários, de integração, de contrato e de aceitação

- **ISTQB CTFL 4.0 (2023)**, sete princípios:
  - teste mostra **presença**, não ausência;
  - **exaustivo é impossível**;
  - **testar cedo**;
  - **defeitos se agrupam**;
  - **testes se desgastam**;
  - **depende do contexto**;
  - **falácia da ausência de defeitos**.
- Níveis: **componente, integração de componentes, sistema, integração de sistemas, aceitação**. **Confirmação (reteste)** × **regressão**.
- **Pirâmide (Cohn)**: muitos unitários, menos integração, poucos ponta a ponta. Antipadrão: **casquinha de sorvete**.
- **TDD (Beck)**: **vermelho → verde → refatorar**.
- **Dublês (Meszaros)**:
  - **fictício** (só preenche);
  - **stub** (respostas prontas);
  - **espião** (registra chamadas);
  - **mock** (verifica **interações esperadas**);
  - **falso** (implementação simples, repositório em memória).
  - Excesso de mocks prende à implementação; **não mockar biblioteca de terceiros diretamente**.
- **Integração**: banco em memória **esconde defeitos**; **Testcontainers** + **@ServiceConnection**; **WireMock** simula erros e timeouts.
- **Contrato orientado ao consumidor**: o teste do consumidor gera o contrato; o fornecedor o verifica; checagem de compatibilidade antes de implantar. Verifica **formato e significado**, não toda a regra.
- **Aceitação**: **usuário, operacional, contratual e regulatória, alfa, beta**. **BDD (Gherkin, Cucumber)**. Ponta a ponta só em **fluxos críticos**.
- **JUnit 6 (set/2025)**: Java 17, **JSpecify**, **descontinuou o motor do JUnit 4**. **Boot 4 removeu @MockBean e @SpyBean** → **@MockitoBean / @MockitoSpyBean**; **RestTestClient**; **MockMvcTester** (3.4). Fatias: **@WebMvcTest**, **@DataJpaTest**; contexto inteiro: **@SpringBootTest**.

## 2. Análise estática, cobertura e revisão

- Camadas: compilador, **Checkstyle** (estilo), **SpotBugs / Error Prone** (padrões de defeito), **SonarQube**, **NullAway com JSpecify**, **ArchUnit** (regras de arquitetura), segurança.
- **Portão de qualidade** sobre o **código novo e alterado**. Falsos positivos suprimidos **com justificativa**; a ferramenta **não prova ausência** de defeitos.
- **Cobertura**:
  - **comandos**;
  - **decisões/ramos** (**inclui a de comandos**; o inverso não);
  - **condições** (**não garante a de decisões**: a·b com (V,F) e (F,V) dá sempre falso);
  - **MC/DC** (cada condição afeta a decisão; **DO-178C**, aviação);
  - **caminhos** (exponencial).
- **JaCoCo**. **Cobertura mede execução, não verificação.**
- **Teste de mutação (PIT)**: mutante **morto** (algum teste falhou) ou **sobrevivente**. **Escore** = mortos, descontados os **equivalentes**. Caro: código alterado e críticos.
- **ISO/IEC 20246:2017**: **informal**, **walkthrough** (o autor conduz), **revisão técnica** (pares, consenso), **inspeção** (**Fagan**, IBM; papéis, critérios, métricas; **o autor não conduz**). **Programação em par** é revisão contínua.
- **Pull request**: mudanças **pequenas**, automação antes, comentários sobre o código, **ao menos um revisor além do autor**. **Código de IA passa pela mesma revisão**; a responsabilidade é de quem aprova.
- Exemplo: validação de CPF com **100% de linhas**, mutante sobrevive porque **nunca se testou CPF inválido**.

## 3. Automação e dados de teste

- Automatizar compensa em **regressão**, cálculos críticos, contratos e **teste de fumaça**; não na exploração e na usabilidade.
- **Determinismo**: **Clock injetado**, semente fixa, **fuso e localidade explícitos**, sem dependência de ordem.
- **Testes instáveis**: espera fixa, estado compartilhado, concorrência, serviços externos. **Esperar pela condição (Awaitility)**; **quarentena com responsável**. **Repetir até passar esconde defeitos.**
- **@Transactional no teste só desfaz na mesma thread**: com servidor em porta aleatória e HTTP, **nada é desfeito**. **Flyway** no teste.
- Dados: **construtor de dados de teste**, **mãe de objetos**, **testes baseados em propriedades** (reduzem ao menor caso), **cópias mascaradas** em subconjunto, dados de referência versionados.
- Mascaramento: **mesmo pseudônimo em todas as tabelas**, **irreversível**. **ISO 27002 8.33** (dados de teste) e **8.31** (separação de ambientes); PPSI **16.8**.
- **CPF aleatório válido pode ser real.** Notificações para **servidor falso**.
- Exemplo: teste falha **entre 21h e meia-noite** (UTC × Brasília) → **relógio injetado** e casos nas **viradas de dia**.

## 4. Limites das métricas

- Boa métrica: **validade, confiabilidade, custo razoável, não induz comportamento ruim**.
- **Cobertura como meta** gera testes sem verificação (**Goodhart**).
- **Contagem de defeitos depende do esforço**: preferir a **taxa de escape** ponderada pela gravidade.
- **Complexidade ciclomática** penaliza switch simples (**complexidade cognitiva** corrige). Supressões baixam contagens.
- **Métricas melancia**: verdes por fora, vermelhas por dentro.
- **ISO/IEC 25010:2023**: **9 características**: adequação funcional, eficiência, compatibilidade, **capacidade de interação** (ex-usabilidade), confiabilidade, segurança, manutenibilidade, **flexibilidade** (ex-portabilidade) e **proteção contra danos (safety)**, nova. Acessibilidade → **inclusividade e assistência**; maturidade → **ausência de falhas**; novas: **autodescrição, resistência, escalabilidade**.
- **GQM (Basili)**: **objetivo → perguntas → métricas**. Métricas **em conjunto**, tendências, contexto. **SPACE (2021)**: satisfação, desempenho, atividade, comunicação, eficiência. **Não usar métrica manipulável para avaliação individual.**
- Exemplo: **80% de cobertura** e **15% de escore de mutação**; trocar por critérios combinados.

## 5. Verificação por tipo de requisito

- **Matriz de rastreabilidade** → **cobertura de requisitos** (≠ cobertura de código).
- **Tabela de decisão** (3 condições binárias → **até 8 regras**), **transição de estados** (**inválidas também**), **casos de uso**.
- Baseadas em experiência: **suposição de erros**, lista de verificação, **exploratório** (**sessões com missão, tempo e registro**).
- **Segurança**: **casos de abuso** viram testes negativos; **teste de regressão por vulnerabilidade**; matriz de acesso; DAST na esteira. **ISO 27002 8.29.**
- **Desempenho mensurável** (p95, taxa, volume de 3 anos). Cuidados: **modelo de carga realista**, ambiente equivalente, **aquecimento (JIT)**, monitorar recursos, **omissão coordenada** (manter **taxa de chegada constante**). Teste curto na esteira contra **linha de base**.
- **Acessibilidade**: automática na suíte + **manual** (teclado, leitor de tela, ampliação) + **pessoas com deficiência**. **WCAG-EM** (escopo, exploração, **amostra**, auditoria, relato).
- Exemplo: p95 de 300 ms com gerador que esperava respostas; com **taxa constante**, **2,5 s** e pool esgotado.
