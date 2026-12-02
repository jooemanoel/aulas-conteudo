# 3.3.1 Modelagem e persistência (parte 1)

## 1. Modelagem relacional, normalização e integridade

- **Codd (1970)**: relação é **conjunto**; sem cláusula de ordenação, **não há ordem garantida**.
- **Superchave** → **chave candidata** (mínima) → **primária** (única, **não nula**); as outras viram **alternativas** (unicidade). **Estrangeira** referencia primária ou única.
- **Substituta como primária + natural com unicidade**. CPF como primária espalha dado pessoal.
- **Lei 14.534/2023**: **CPF número único**. **IN RFB 2.229/2024**: **CNPJ alfanumérico** desde **julho/2026** (14 posições; **12 alfanuméricas**, **DV numéricos**). **Coluna numérica era erro** (perde zeros).
- **UUID v4** aleatório espalha o índice; **v7 (RFC 9562)** é **ordenado pelo tempo**.
- **Anomalias** de **inserção, atualização e exclusão**. Base: **dependência funcional**.
  - **1FN**: atributos **atômicos** (sem lista de telefones);
  - **2FN**: **sem dependência parcial** da chave composta (chave simples na 1FN já está na 2FN);
  - **3FN**: **sem dependência transitiva**. **Kent**: "a chave, a chave inteira e nada além da chave";
  - **BCNF**: **todo determinante é chave candidata**; **4FN**: multivaloradas; **5FN**: junção.
- **Desnormalização**: redundância deliberada, com **ganho medido** e mecanismo de coerência.
- Integridade **de entidade, referencial e de domínio** (CHECK).
- Ações da FK: **NO ACTION** (padrão) e **RESTRICT** impedem (diferem no **momento da verificação**); **CASCADE** propaga (perigosa em histórico); **SET NULL / SET DEFAULT**.
- **Índice único parcial** (uma designação ativa). **Restrição no banco fecha a janela de corrida.**

## 2. Documentais, chave-valor e vetoriais

- **NoSQL**: **documental, chave-valor, colunas largas e grafos**; muitos seguem **BASE**.
- **Documental (MongoDB)**: **esquema na leitura**. **Embutir** o lido junto e limitado; **referenciar** o compartilhado ou ilimitado. Limite de **16 MB**. Atomicidade **do documento** (multidocumento desde a **4.0**, mais cara). **JSONB** no Postgres.
- **Chave-valor (Redis)**: só pela chave, em **memória**, com **TTL**; comandos **atômicos** (contadores). Persistência opcional (**fotografias** ou **registro de comandos**): **não é o único lugar de dados críticos**.
- **Vetores**: **pgvector** (tudo junto, transações) × banco dedicado. Cuidados: **filtro deve participar da busca**, **trocar o modelo recalcula tudo**, memória (**quantização**).

## 3. Cache e busca textual

- Padrões: **cache aside** (mais comum), **read-through**, **write-through**, **write-behind** (**pode perder gravações confirmadas**).
- **Invalidação** (Karlton): **TTL** e remoção. Na alteração: **gravar no banco e remover a entrada**. Descarte: LRU, LFU, FIFO.
- Problemas: **avalanche** (uma recarrega, renovar antes, **TTL aleatório**); chaves inexistentes (**guardar o vazio**); divergência entre caches locais.
- **Chave sem o contexto do usuário** entrega dados de um a outro.
- **HTTP (RFC 9111)**: **no-store** (sensíveis), **no-cache** (guarda, **revalida sempre**), **private**, **max-age**; **ETag → 304**.
- **Spring**: **@EnableCaching**, **@Cacheable**, **@CachePut**, **@CacheEvict**; **por proxy**; **sync** evita avalanche. Padrão sem provedor: **mapa sem expiração** (inadequado). **Caffeine** (local), **Redis**.
- **LIKE '%x'** **não usa índice** e não ordena por relevância.
- **Texto completo**: análise (termos, minúsculas, **acentos**, **palavras vazias**, **radical**) → **índice invertido**. **Consulta e indexação com a mesma análise.**
- **Postgres**: tsvector/tsquery, **GIN**, **trigramas**, **unaccent**. **Elasticsearch/OpenSearch (Lucene)**: analisadores, **erro de digitação**; índice é **cópia derivada** (CDC ou outbox); **quase tempo real** (1 s). Mudar a análise exige **reindexar**.

## 4. Escolha de armazenamento

- Perguntas: relações, **padrões de acesso**, garantias, volume, latência e **capacidade de operar**.
- Transacional → **relacional**; estrutura variável → **documental ou JSONB**; sessões e cache → **chave-valor**; vínculos → **grafos**; medições → **séries temporais**; palavras → **motor de busca**; sentido → **vetorial**; arquivos → **objetos** (banco guarda só a **referência**).
- **OLTP** (por linha) × **OLAP** (**por coluna**). Relatórios pesados → **réplica de leitura** ou base analítica.
- **Persistência poliglota** (Fowler e Sadalage): custo de operação e **escrita dupla**. **Começar pelo relacional.** Definir a **fonte da verdade**; derivados devem ser **reconstruíveis**.
- **Particionamento** por data (descartar partições) × **sharding** (a **chave** decide se a carga se espalha).

## 5. Transações, concorrência e evolução de esquemas

- **ACID (Härder e Reuter, 1983)**: atomicidade, consistência (**parte depende da aplicação**), isolamento, durabilidade.
- **MVCC**: **leitores não bloqueiam escritores** e vice-versa. **Transação longa impede a limpeza** de versões.
- **Isolamento de instantâneo (Berenson, 1995)**: no Postgres, **repeatable read** já impede fantasmas, mas admite a **distorção de escrita (write skew)**: dois auditores se dispensam do plantão ao mesmo tempo.
- Defesas: **serializável de verdade** (**SSI** do Postgres aborta uma), **SELECT FOR UPDATE** ou **materializar o conflito**. **O "serializável" do Oracle é instantâneo.**
- **Atualização perdida** (em read committed): **atualização atômica**, versão ou bloqueio pessimista.
- **DDL transacional no Postgres**; **no MySQL e no Oracle, confirma implicitamente** (migração pela metade).
- Alteração que espera bloqueio **enfileira todas as consultas**: **lock_timeout** curto e repetição.
- Postgres **11+**: coluna com padrão constante é **instantânea**; mudar tipo **reescreve**; restrição em tabela grande: **NOT VALID** e validar depois.
- **ddl-auto** do Hibernate: none, **validate**, update, create, create-drop (padrão em **bancos embutidos** sem migração). **Em produção: migrações versionadas**; update não remove nem renomeia.
