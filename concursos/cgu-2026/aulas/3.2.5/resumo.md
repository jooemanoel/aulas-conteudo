# 3.2.5 Confiabilidade das aplicações

## 1. Contêineres, nuvem e sem servidor

- **Máquina virtual**: SO completo sobre o **hipervisor**. **Contêiner**: processo isolado que **compartilha o núcleo** (**namespaces** limitam o que vê; **cgroups**, o que consome). Sobe rápido, mas **isola menos**.
- **Imagem** (imutável, em **camadas**, via **Dockerfile**; dependências antes do código) × **contêiner** (instância). Padrão **OCI**.
- Práticas: **múltiplos estágios**, **sem superusuário**, **sem segredos na imagem** (camadas guardam o apagado), **versão fixa ou digest**, não **latest**.
- Sistema de arquivos **efêmero** (volumes ou serviços externos). **Infraestrutura imutável.** **Doze fatores**: configuração no ambiente, processos sem estado, **logs na saída padrão**, **descartabilidade**.
- **Kubernetes** é **declarativo** (estado desejado × real). **Pod** (menor unidade, descartável), **Deployment** (réplicas, atualização gradual), **Service** (endereço estável), **ConfigMap** e **Secret** (**base64 não é criptografia**).
- **Request** (reserva) e **limite**: acima do limite de **CPU, desacelera**; de **memória, é encerrado**.
- Sondas: **liveness** (falha → **reinicia**), **readiness** (falha → **sai do tráfego**, sem reiniciar), **startup** (suspende as outras na subida). **Liveness consultando o banco** causa **ciclo de reinícios**.
- **SIGTERM** → **desligamento gracioso** (prazo de **30 s**); padrão no Spring Boot desde a **3.4**.
- **Serverless / FaaS**: escala **a partir de zero**, cobra por execução; sem estado, com tempo máximo. **Cold start** (em Java: **imagem nativa GraalVM** ou instâncias pré-aquecidas). Bom para carga **irregular**; ruim para carga constante e longa; **aprisiona ao provedor**.
- **NIST SP 800-145**: **5 características** (autosserviço, acesso pela rede, **agrupamento**, **elasticidade**, **serviço medido**), **IaaS/PaaS/SaaS**, implantação **privada, comunitária, pública, híbrida**.
- **Responsabilidade compartilhada**: em todos os modelos, **dados, classificação, identidades e configuração ficam com o cliente** (repositório público é erro do cliente).
- **Regiões e zonas de disponibilidade.**
- **IN GSI 5/2021**:
  - **dados no Brasil**, com cópia atualizada no país; **restritos não saem** (art. 18);
  - **sistemas estruturantes só em nuvem privada ou comunitária** pública (art. 11);
  - **devolução dos dados** e **proibição de uso secundário**, inclusive para IA (art. 19).
- **IN GSI 8/2025**: admite **reservado e secreto** em nuvem **privada ou comunitária**, no Brasil, com **algoritmo de Estado** e **chaves do órgão**. Vedados **ultrassecreto** e nuvem **pública ou híbrida**.

## 2. Logs, métricas e rastreamento

- **Observabilidade** responde a perguntas **não previstas**. Três sinais: **logs, métricas e rastros**.
- **Logs**: níveis TRACE < DEBUG < INFO < WARN < ERROR (Actuator muda em execução). **Log estruturado** (JSON; nativo no Boot **3.4**). **SLF4J + Logback**. **MDC** é **por thread**: propagar e **limpar**. Saída padrão em contêineres.
- **Sem senhas, tokens nem dados pessoais desnecessários** (LGPD, necessidade).
- **IN GSI 5, art. 13**: provedor guarda registros **1 ano**; órgão, **5 anos**. **ISO 27002**: 8.15 (logs), 8.16 (monitoramento), **8.17 (relógios)**.
- **Métricas**: **contador** (só cresce; olhar a taxa), **medidor** (sobe e desce), **histograma** (percentis **no servidor**, combináveis), **resumo** (percentis na instância, **não combináveis**).
- **Cardinalidade**: **ID de usuário como etiqueta estoura** o servidor; rota **pelo modelo**.
- **Sinais de ouro**: **latência, tráfego, erros, saturação**. **RED** (serviços) e **USE** (recursos). Latência dos **erros medida à parte**.
- **Micrometer** (fachada) + **Prometheus** (coleta por consulta).
- **Rastro** (jornada) e **trechos** (spans) em árvore. **W3C traceparent**; em mensageria, nos cabeçalhos.
- **OpenTelemetry** (OTLP, coletor). No Boot 3, **Micrometer Tracing substituiu o Sleuth**; IDs entram nos logs.
- Amostragem **na origem** (barata, às cegas) × **na cauda** (guarda erros e lentas). Boot: **10%**.
- **Métrica avisa, rastro mostra onde, log explica por quê.** Alertar **sintomas**, acionáveis; evitar **fadiga**.

## 3. Latência, disponibilidade, capacidade e tolerância a falhas

- **Latência de cauda (Dean e Barroso, 2013)**: 100 servidores com 1% de lentidão → **~63%** de chance de ao menos um lento. **Requisição redundante** (só idempotentes).
- **Decreto 12.572/2025 (PNSI)**: **disponibilidade, integridade, confidencialidade e autenticidade**.
- **Noves**: 99% ≈ **3,65 dias/ano**; **99,9% ≈ 8h45/ano (43 min/mês)**; 99,99% ≈ 52 min; 99,999% ≈ 5 min.
- **Disponibilidade = MTBF / (MTBF + MTTR)**. **Reduzir o reparo pela metade equivale a dobrar o MTBF.**
- **Em paralelo**: duas réplicas de 99% → **99,99%**, se as falhas forem **independentes**.
- **SLI** (medida) → **SLO** (meta) → **SLA** (compromisso formal). SLO **mais rigoroso** que o SLA.
- **Orçamento de erros**: 99,9% em 30 dias ≈ **43 min**; esgotado, **congelar mudanças arriscadas**. **100% é a meta errada.**
- **Lei de Little**: em andamento = **taxa × tempo** (200/s × 0,5 s = 100; com 5 s, **1.000**): mecanismo da **falha em cascata**.
- **N+1**: três zonas abaixo de **2/3** cada. **Autoescala reage com atraso** e precisa de máximo (20 instâncias × 20 conexões = 400). **Descarte de carga** (429/503).
- **Falha** (causa) → **erro** (estado interno) → **defeito** (percebido pelo usuário).
- **Ativo-ativo** × **ativo-passivo** (failover; reserva **quente** ou **fria**). ISO 27002 **8.14**.
- **Cérebro dividido** → **quórum**: **2f + 1 nós toleram f falhas**.
- **Disjuntor**: **fechado** (mede falhas e lentidão) → **aberto** (falha imediata) → **meio aberto** (testes). **Compartimentos** limitam cada dependência. **Resilience4j** (sucessor indicado do **Hystrix**).
- **Engenharia do caos**: hipótese, raio pequeno (**Chaos Monkey**).

## 4. Diagnóstico de integrações

- Roteiro: **sintoma medido → o que mudou → hipóteses com telemetria**. Quem devolve o erro pode ser **vítima**.
- **Dependência forte** limita a disponibilidade; **fraca** permite degradar.
- Testar **de dentro do contêiner**. Camadas:
  - **DNS** (máquina desconhecida);
  - **conexão recusada** (imediata, **nada escuta na porta**);
  - **timeout de conexão** (filtro descartando, rota, máquina fora);
  - **timeout de leitura** (dependência lenta);
  - **TLS** (vencido, **autoridade desconhecida**, cadeia incompleta, nome diferente): **incluir a autoridade, nunca desligar a validação**;
  - **conexão reiniciada** (intermediário fechou conexão ociosa).
- **RFC 9110**: **502** e **504** vêm **do intermediário** (o log da aplicação pode estar vazio); **503** = sobrecarga ou manutenção.
- **HikariCP**: **10 conexões**, espera **30 s**. Esgotamento = **lentidão com banco ocioso** (consultas lentas, **vazamento**, chamada externa na transação).
- **Thread dump** (o que cada thread faz) e **heap dump** (memória; **pode conter segredos**: não expor).
- **NoSuchMethodError** = **conflito de versões**; no Maven vence a **mais próxima da raiz**.
- Mensageria: **atraso do consumidor**; alerta na **DLQ**. **Monitoramento sintético.**

## 5. Continuidade, recuperação e degradação

- **IN GSI 3/2021**: cinco processos obrigatórios (**ativos, riscos, continuidade, mudanças, conformidade**). Plano com atividades críticas, **tempo máximo de falha**, responsáveis **nominais**, limites, retorno e **roteiro de teste**; revisão **anual**.
- **ISO 22301**: **análise de impacto nos negócios** → **período máximo tolerável** > **RTO** (tempo de retomada); **RPO** (perda de dados em tempo); nível mínimo de serviço.
- **RPO** define cópias e replicação; **RTO** define estratégia e local.
- Escada: **backup e restauração** → **chama piloto** → **réplica reduzida** → **ativo-ativo**. Locais **quente, morno, frio**.
- **3-2-1** (+ cópia **imutável** e **zero erro** na restauração).
- **Completa**; **incremental** (rápida de fazer, **lenta de restaurar**); **diferencial** (completa + última). **Log de transações** → **ponto no tempo**.
- **Replicação não é backup** (replica a exclusão e o **ransomware**). **Backup nunca restaurado não é garantia.** ISO 27002 **8.13** e **5.30**.
- Testes: **mesa → simulação → paralelo → interrupção completa**.
- **Degradação controlada**: cache com data, ocultar acessórios, **somente leitura**, **fila com protocolo**, chaves de funcionalidade, modelo alternativo.
- **Fallback**: não depender do que falhou, **não ser mais caro**, ser **visível**.
- **Segurança falha fechada; acessório falha aberto.** Exemplo: consulta ao **CEIS** indisponível → **habilitação pendente**, não "sem sanção".
