# 3.3.3 Fluxos e interoperabilidade (parte 2): Spring Batch

## 6. Trabalhos e etapas

- **Spring Batch 6** (nov/2025; Spring 7, Boot 4, **Java 17**). **Não é agendador**: trabalha com cron, Quartz, CronJob do Kubernetes.
- **Job** (processo completo, com **steps**).
  - **Instância** = trabalho + **parâmetros identificadores** (fechamento do dia 24 ≠ do dia 25).
  - **Execução** = **tentativa**; a instância conclui quando **uma execução conclui**.
  - Parâmetros são **identificadores por padrão**; os **não identificadores** não criam instância nova.
  - **Incrementador** gera instância nova a cada lançamento.
- Execução de etapa registra **lidos, gravados, filtrados, saltados**, confirmações e reversões.
- **Contexto de execução**: o da **etapa** é gravado **a cada commit**; o do **trabalho**, entre etapas. Guarda a **posição para o reinício**.
- **Repositório de trabalhos**: tabelas **BATCH_**.
- **Tasklet** (tarefa única) × **etapa orientada a blocos**.
- Fluxo **sequencial**, **condicional** (curingas), **decisor**, **divisões** paralelas; encerrar como **concluído, falho ou parado**.
- **BatchStatus** (enumeração do framework) × **ExitStatus** (texto personalizável; **é o que as transições avaliam**).
- Boot: **um job único roda na inicialização**. **@EnableBatchProcessing faz a autoconfiguração recuar.**
- **Versão 6**: **JobOperator incorpora o JobLauncher** (descontinuado); padrão é repositório **sem recursos** (não grava metadados); banco com **@EnableJdbcJobRepository**. Boot 4: iniciador **comum (memória)** e **JDBC**.
- Exemplo: outubro falha → novo lançamento é **a mesma instância**; após concluir, **é recusado**. Reprocessar com regra nova = **instância nova** + escrita que **substitui**.

## 7. Leitura, processamento e escrita

- **Chunk**: leitor devolve **um item** (**nulo no fim**); processador item a item; **escritor recebe o bloco inteiro**. **Cada bloco é uma transação.**
- **Tamanho do bloco**: grandes aceleram, mas usam memória, seguram travas e **refazem mais** na falha.
- Processador: **devolver o item** (segue), **devolver nulo** (**filtrado**, diferente de saltado), **exceção** (erro). **Inválido vai para a quarentena, não para o filtro.**
- Leitores: **arquivo plano** (CSV, posicional), **JSON** (Jackson 3), **XML (StAX)**, **cursor** (conexão aberta), **paginado JDBC** (pela última chave, que **precisa ser única**), paginados JPA (deslocamento).
- Escritores: arquivo (cabeçalho e **rodapé com totais**), **JDBC em lote**, JPA, **composto**, **classificador** (válidos × quarentena).
- **@StepScope** injeta parâmetros. **ItemStream**: **abrir, atualizar, fechar** (posição no contexto).
- Escala: **várias threads** (na v6, só o **processamento** é paralelo); **etapas paralelas**; **particionamento** (faixas, contexto próprio); **execução remota**.

## 8. Transação, estado e reinício

- **Cada bloco** em uma transação: leitura, processamento, escrita **e posição salva** confirmam juntos.
- Garantia plena com **dados e metadados no mesmo banco**.
- Arquivo plano grava **após o commit**; **e-mail e API externa não se desfazem**.
- **Tolerância a falhas**: **retry** (transitórias, com limite) e **skip** (permanentes; **limite somado** de leitura, processamento e escrita). Na v6, repetição nativa do **Spring 7** (sem Spring Retry).
- Falha na escrita com skip → **modo de varredura**: regrava **um a um** para isolar o culpado (o **processador roda de novo**).
- **Ouvinte de saltos** grava na quarentena. **Salto sem registro é perda silenciosa.**
- Conciliação: **lidos = gravados + filtrados + saltados** (processamento e escrita); saltos na leitura têm contador próprio.
- **Reiniciar** = mesma instância e parâmetros: **pula etapas concluídas**, retoma do **último bloco confirmado**. Cursor avança pela contagem: **ordem determinística**.
- Controles: **não reiniciável**; **limite de inícios** (padrão: maior inteiro); **allowStartIfComplete** (roda sempre).
- Processo morto deixa a execução **iniciada**: não reinicia. Até a v5, corrigir no banco; **v6: recover()**. **Abandonado é definitivo.**
- **Parar ≠ cair**: a parada espera o controle voltar ao framework. **Desligamento gracioso (SIGTERM)** na v6.
- **Sem repositório persistente, recomeça do zero.**

## 9. Perdas e duplicações no reprocessamento

- Reinício seguro exige: **estado salvo com os dados**, **entrada imutável**, **efeitos desfeitos pela reversão**.
- **Reiniciar ≠ executar de novo**: instância nova **processa tudo**; escritor que só insere **duplica**. Escritor **idempotente**.
- **Entrada imutável**: **hash do arquivo como parâmetro identificador**; mover ou apagar o arquivo **só na etapa final**.
- **Indicador de processamento** com **paginação por deslocamento** **pula registros**: paginar **pela chave** ou cursor.
- **Efeitos externos se repetem** (retry, varredura, reinício): gravar **pendências** na transação e enviar **em etapa seguinte**, com **chave de idempotência**.
- Perdas silenciosas: **salto sem ouvinte**, **filtro escondendo inválidos**, atualização sem linha (o escritor JDBC **falha se nada foi alterado**).
- **Particionamento** confina o reprocessamento às partições que falharam.
- Exemplo: limpar competência + importar. No reinício, a limpeza concluída é **pulada**. Com **allowStartIfComplete**, ela **apagaria os 136 mil já gravados**, sem erro.
