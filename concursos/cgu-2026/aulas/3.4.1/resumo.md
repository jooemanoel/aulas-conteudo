# 3.4.1 Segurança de aplicações

## 1. Ameaças e vulnerabilidades

- **Ameaça** (causa potencial) × **vulnerabilidade** (fraqueza explorável) × **risco** (probabilidade × impacto). **Superfície de ataque**: endpoints, formulários, arquivos, filas, interfaces administrativas, dependências.
- **CVE** (vulnerabilidade específica) × **CWE** (tipo de fraqueza) × **CVSS** (gravidade, 0 a 10; **v4, 2023**). **Gravidade ≠ prioridade**: **EPSS** (probabilidade em 30 dias), catálogo de **exploradas** (CISA), exposição e criticidade.
- **OWASP Top 10 (2025)**:
  - 1. **quebra de controle de acesso** (incorporou o **SSRF**);
  - 2. **configuração incorreta** (subiu do 5º);
  - 3. **cadeia de suprimento de software**;
  - 4. falhas criptográficas;
  - 5. **injeção**;
  - 6. **projeto inseguro**;
  - 7. falhas de autenticação;
  - 8. integridade de software ou dados;
  - 9. **registro e alerta**;
  - 10. **condições excepcionais** (nova; inclui **falhar aberto**).
- **Projeto inseguro** é falha de **desenho**: corrige-se mudando o desenho.
- **OWASP API (2023)**: **consumo irrestrito de recursos**, **fluxos de negócio sensíveis** em massa, **inventário inadequado** (versões e ambientes esquecidos), **consumo inseguro de APIs** de terceiros.
- Interfaces: **XSS**, **CSRF**, **redirecionamento aberto**, **clickjacking** (cabeçalhos contra embutir).
- **Modelagem de ameaças** (PPSI **16.14**): o que construímos, o que pode dar errado, o que faremos, fizemos bem? **Fronteiras de confiança** + **STRIDE**:
  - **falsificação** → autenticidade;
  - **adulteração** → integridade;
  - **repúdio** → não repúdio;
  - **divulgação** → confidencialidade;
  - **negação de serviço** → disponibilidade;
  - **elevação de privilégio** → autorização.

## 2. Validação de entradas e controle de acesso

- **Toda entrada é não confiável** (inclusive respostas de APIs e **saída de LLM**). Validar **no servidor**: **sintática** e **semântica**. **Lista de permissão > lista de bloqueio.** **Normalizar antes de validar.** Inválido se **rejeita**, não se corrige.
- **Injeção**: dado misturado ao comando. Defesa: **separar comando e dado**.
  - SQL: **consulta parametrizada**; **identificadores** (coluna de ordenação) por **lista de permissão**;
  - SO: programa e **argumentos separados**;
  - NoSQL: **operadores** no lugar de texto → exigir o **tipo**;
  - **SpEL e modelos**: nunca avaliar entrada;
  - logs: **log estruturado**.
- **XSS**: **refletido, armazenado, baseado no DOM**. Defesa: **codificação da saída conforme o contexto**; **th:utext** e **v-html** não escapam; **sanitizador** com lista de permissão; **CSP** complementar (**o Spring Security não envia CSP por padrão**).
- **SSRF**: servidor busca URL do usuário → **serviço de metadados** da nuvem. **Validação textual não basta**: lista de destinos, **resolver e bloquear faixas internas a cada redirecionamento**, restringir saída, **IMDSv2 (token)**.
- Arquivos: **travessia de diretórios**, tipo **pelo conteúdo**, renomear, fora da área pública; **zip slip** e **bomba de compressão**.
- **Desserialização**: Java nativa executa código (**filtros**); JSON com **tipagem polimórfica aberta**. Usar **DTOs com tipos explícitos**.
- **ReDoS**; limites de tamanho e profundidade.
- Sessão: **troca do identificador no login** (fixação; o Spring faz por padrão); cookie **HttpOnly, Secure, SameSite**; expiração e invalidação. Arquivos por **link assinado curto**.

## 3. Segredos e dependências

- Ciclo do segredo: **geração forte → cofre** (nunca no código, imagem, logs ou cliente; **segredo no app é público**) → **acesso por identidade** → **rotação** (aceitar antiga e nova na transição) → **revogação** (**apagar o commit não resolve**: revogar, trocar e investigar uso).
- **Credenciais dinâmicas** e **identidade da carga de trabalho** eliminam segredos longos.
- **Varredura de segredos** no histórico, imagens e pacotes do cliente.
- PPSI **16.4 e 16.5**: inventário de componentes de terceiros.
- **SBOM** (**CycloneDX**, **SPDX**, que é norma ISO) + **SCA**. Priorizar com **alcançabilidade**.
- Spring Boot: corrigir **subindo o Boot**; em urgência, sobrescrever a versão gerenciada.
- Ataques: **typosquatting**, **confusão de dependências** (nomes internos **só no repositório interno**), **tomada de pacote**.
- **Log4Shell (dez/2021)**: CVSS 10, muitas vezes **transitiva**. **SBOM respondeu em horas.** Spring Boot com **Logback** padrão não era afetado.

## 4. Testes de segurança autorizados

- **SAST** (código, cedo, falsos positivos), **DAST** (de fora, não aponta a linha), **IAST** (instrumenta), **SCA**, **fuzzing**, **pentest** (**caixa preta, cinza, branca**). PPSI **16.12** (estático e dinâmico) e **16.13** (**pentest autenticado manual** em críticas).
- **Equipe vermelha** (testa também detecção e resposta). **Programa de divulgação** (não perseguição) e **recompensa**. PPSI **16.2**. **security.txt (RFC 9116)**.
- **OWASP ASVS 5.0 (mai/2025)**: **17 capítulos**, **3 níveis cumulativos**.
- **CP, art. 154-A** (Lei 12.737/2012; redação da **Lei 14.155/2021**): invadir dispositivo **sem autorização**, para obter, adulterar ou destruir dados ou instalar vulnerabilidades. A 14.155 **retirou "violação de mecanismo de segurança"** e elevou a pena a **1 a 4 anos**. **Testar sem autorização é crime.**
- **Autorização escrita** por quem tem competência + **regras de engajamento** (PPSI **18.1**): escopo, janela, técnicas proibidas (**DoS, engenharia social**), **excluir sistemas de terceiros**, dados mínimos, interrupção, **aviso ao monitoramento**.
- Relatório com evidência; correção priorizada (**18.3**); **reteste** (**18.4**).

## 5. Prevenção de vazamentos

- Maioria vem de **configuração e exposição acidental**:
  - **erros detalhados** (Problem Details + **ID de correlação**; o Boot **não inclui stack trace por padrão**);
  - **existência revelada** (**404 em vez de 403**; tempos diferentes);
  - **caches compartilhados** (**no-store**);
  - **cliente** (localStorage, **source maps**, chaves);
  - **arquivos e interfaces esquecidos** (**.git** publicado, backups, listagem, consoles, documentação interna, APIs antigas, **repositórios públicos**);
  - **exportações** com colunas a mais (**o controle é o que o servidor entrega**);
  - **documentos** (metadados; **tarja desenhada não remove o texto do PDF**);
  - **Referer** (**política de referência**).
- Organizacionais: classificação, **DLP** (PPSI **3.13**), saída de rede, **monitoramento de volume**.

## 6. Registros, evidências e incidentes, inclusive com IA

- **Registro de segurança**: autenticações, negações, ações administrativas, dados sensíveis, configuração. **Quando, onde, quem, o quê, resultado + correlação.** PPSI **8.9 a 8.11** (centralizar, reter, **revisar semanalmente**). **Registrar sem alertar não basta.**
- **Falhar fechado**: exceção na verificação de permissão **nega**. Exceção engolida, estado inconsistente, detalhes vazados.
- **Decreto 10.748/2021**: incidente cibernético compromete **disponibilidade, integridade, confidencialidade ou autenticidade**; **Rede Federal de Gestão de Incidentes** (**obrigatória** na administração direta, autárquica e fundacional; **voluntária** para estatais), coordenada pelo **GSI / CTIR Gov**. **Comunicar imediatamente.** Com dados pessoais, também ANPD e titulares; **registro de todo incidente por 5 anos**.
- **NIST SP 800-61**: rev. 2 (2012) com **4 fases**; **rev. 3 (abr/2025)** reorganiza pelas funções do **CSF 2.0** (**governar, identificar, proteger, detectar, responder, recuperar**).
- Contenção: revogar credenciais, **desligar por chave**, bloquear, isolar. **Preservar antes de remediar.**
- **Ordem de volatilidade (RFC 3227)**: memória → temporários → disco → logs remotos → arquivos. Contêiner: **exportar antes de destruir**; registrar o **digest**; suspender rotação de logs.
- **Hash na coleta**, trabalho sobre cópias. **Cadeia de custódia (CPP, art. 158-A)**, **10 etapas (158-B)**. **ISO/IEC 27037**, **NC 21 do GSI**.
- **IA**: registrar **modelo e versão**, instrução de sistema, entrada, **trechos recuperados**, ferramentas, filtros, aprovações e resposta. **Repetir a pergunta não reproduz**: **o registro é a evidência**. Pedir logs do provedor de imediato.
- Incidentes de IA: injeção com exfiltração, revelação, **envenenamento**, consumo abusivo, cadeia. Contenção: **chave de desligamento**, revogação, retirar documentos envenenados, voltar versão. **MITRE ATLAS.** **Sem lei de IA em vigor** (PL do Senado de dez/2024 na Câmara).
