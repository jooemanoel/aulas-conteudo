# 3.2.3 Comunicação e consistência

## 1. Mensageria, eventos e persistência

- **Fila ponto a ponto**: cada mensagem vai a **um consumidor** (**consumidores concorrentes**). **Publicação e assinatura**: **cada assinante recebe sua cópia**.
- **Broker de filas (RabbitMQ, AMQP)**: **exchange** encaminha às filas; a mensagem **sai após a confirmação**.
- **Registro distribuído (Kafka)**: tópico **só acrescenta**, em **partições**; a mensagem **fica retida**; o consumidor controla o **offset** e pode **reprocessar**.
  - **Ordem só dentro da partição** (mesma **chave**, mesma partição);
  - no grupo, **cada partição tem um consumidor**: paralelismo máximo = **número de partições**;
  - **grupos diferentes leem independentemente**.
- **ACK depois de processar**; antes evita repetição, mas **perde** se falhar.
- Garantias: **no máximo uma vez**, **pelo menos uma vez** (**a mais comum**) e **exatamente uma vez** (com banco ou outro sistema, obtida por **pelo menos uma vez + consumidor idempotente**).
- **Mensagem envenenada** → após tentativas limitadas, **dead letter queue** (monitorar).
- Durabilidade: fila **durável**, mensagem **persistente**, réplicas; **produtor que não espera a confirmação escolhe "no máximo uma vez"**.
- **Escrita dupla** (banco + broker sem transação comum): **inverter a ordem não resolve**. Solução: **transactional outbox** (evento numa **tabela de saída na mesma transação**; processo separado publica, por polling ou **CDC**). Garante **pelo menos uma vez**.
- **@TransactionalEventListener** evita publicar transação desfeita, mas **pode perder** o evento: precisa de **outbox**.
- **LGPD**: eventos com **dados mínimos** (necessidade, art. 6º, III) e **retenção consciente**.

## 2. Falhas, repetição, idempotência e consistência

- **Falha parcial**: com **timeout**, não se sabe se **perdeu, processou ou está lento**. Repetir exige **idempotência**.
- **Prazos coerentes** na cadeia (propagar o **prazo restante**).
- **Repetir só falhas transitórias** (timeout, conexão, **503**, **429 com Retry-After**). **Família 400 não se repete.**
- **Backoff exponencial + jitter** (evita o **efeito manada**). **Amplificação**: 3 camadas × 3 tentativas = **27 chamadas**; repetir **numa camada só**. Falha persistente → **disjuntor**.
- Preferir **definir estado** a **incrementar**; **atualização condicional** ("pago se pendente").
- **Chave de idempotência**:
  - identifica a **operação lógica, não a tentativa** (UUID gerado uma vez);
  - gravada **na mesma transação do efeito**;
  - repetição devolve o **resultado guardado**;
  - simultâneas → **restrição de unicidade** (**409**);
  - **mesma chave com conteúdo diferente é rejeitada**;
  - **expira**.
- **Consumidor idempotente**: guarda o **ID da mensagem** na transação do efeito.
- **ETag + If-Match** → **412** se o recurso mudou.
- **Consistência forte (linearizabilidade)** × **eventual**. Intermediárias: **ler as próprias gravações**, **leituras monotônicas**, **causal**.
- **CAP (Brewer; Gilbert e Lynch, 2002)**: **partições acontecem**; durante elas, escolhe-se **consistência ou disponibilidade**. "Escolha dois de três" é **simplificação enganosa**. **PACELC**: sem partição, **latência × consistência**.
- **C do CAP (linearizabilidade) ≠ C do ACID (estado válido)**. **BASE**: basicamente disponível, estado flexível, consistência eventual.
- Na interface: **"recebida e em processamento"**, não "concluída".

## 3. Integração e coordenação

- **Hohpe e Woolf (2003)**, quatro estilos:
  - **arquivos** (simples, latência alta);
  - **banco compartilhado** (esquema vira contrato imutável);
  - **invocação remota** (acoplamento temporal);
  - **mensageria** (desacopla, consistência eventual).
- **gRPC**: **HTTP/2**, **protocol buffers** (binário), contrato em arquivo, **fluxos bidirecionais**; não legível e limitado no navegador.
- Requisição-resposta por mensageria: **ID de correlação + fila de resposta**.
- Padrões: **roteador por conteúdo**, **tradutor**, **divisor e agregador**, **modelo canônico** (10 sistemas dois a dois: **até 45 conexões**).
- **Webhooks**: validar **assinatura HMAC**, **responder rápido e processar depois**, ser **idempotente**.
- **ID de correlação** propagado em tudo.
- **Two-phase commit**: preparar (com bloqueios) e confirmar. Coordenador que falha **trava os participantes**; reduz disponibilidade; **evitado entre microsserviços**.
- **Saga (Garcia-Molina e Salem, 1987)**: transações locais + **compensações em ordem inversa**. **Compensar não é desfazer tecnicamente** (anular o empenho, enviar retificação).
  - **Coreografada** (sem coordenador) × **orquestrada** (preferida com muitas etapas).
  - Etapas **compensáveis**, **pivô** (ponto sem retorno) e **repetíveis**.
  - **Saga não tem isolamento**: estados intermediários visíveis. Contramedidas: **bloqueio semântico** ("pendente") e releitura.
- Exemplo da **viagem**: falha na passagem → **anula o empenho**; a emissão é o **pivô**; o aviso é **repetido** até entregar.

## 4. Evolução de contratos e migração de esquemas

- Contrato de mensagem é mais difícil de evoluir: **produtor não conhece consumidores** e **mensagens ficam guardadas**.
- **Avro, protobuf, JSON Schema** + **registro de esquemas** (recusa esquema incompatível).
- Modos:
  - **para trás**: consumidor novo lê mensagem antiga; **atualizar consumidores primeiro**; remover campo e acrescentar opcional com padrão são compatíveis;
  - **para frente**: consumidor antigo lê a nova; **produtores primeiro**;
  - **completa**: ordem não importa;
  - **transitivas**: contra **todas** as versões.
- **Protobuf**: **nunca reaproveitar número de campo** (reservar).
- Eventos antigos são **imutáveis**: **upcasting** na leitura.
- **Migrações versionadas** (Flyway, Liquibase; o Boot aplica na inicialização). **Flyway**: **migração aplicada não se edita** (**checksum** falha); corrige-se com nova. **Liquibase**: changesets com **rollback declarado**.
- Implantação gradual e azul-verde: **o esquema serve às duas versões**. Renomear ou apagar coluna **derruba a antiga e impede a reversão**.
- **Expandir e contrair**: **acrescentar coluna nula** → gravar nas duas → **preencher em lotes** → ler da nova → usar só a nova → **remover a antiga** quando ninguém, **nem a versão de reversão**, a usa.
- Ensaiar alterações que **bloqueiam a tabela**; índices **sem bloqueio**. **Separar migração de esquema e de dados.**
