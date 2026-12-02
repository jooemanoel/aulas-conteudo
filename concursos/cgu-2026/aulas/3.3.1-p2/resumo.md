# 3.3.1 Modelagem e persistência (parte 2)

## 6. Persistência em Java com JPA

- **Jakarta Persistence** (pacotes **jakarta** desde a 3.0). **Especificação**; provedor padrão no Boot: **Hibernate**. **JPA 3.2** (2024) no Boot 4, com Hibernate 7.
- **@Entity** exige **@Id** e **construtor sem argumentos**; **não pode ser final** (proxies), por isso **record não é entidade**, mas serve como **embutido** (3.2).
- Geração do ID: **IDENTITY** (insere na hora, **impede lote**), **SEQUENCE** (reserva **50**, coerente com o incremento do banco), **TABLE** (lenta), **UUID** (3.1).
- **Enum gravado pela posição por padrão**: reordenar corrompe. Usar **STRING**. **@Transient**, **@Version**.
- **equals/hashCode pelo ID gerado falham** (nulo antes de persistir): chave natural ou hashCode constante.
- **Bidirecional**: o **dono tem a FK** (**@JoinColumn**); o inverso usa **mappedBy**. **Só o dono vai ao banco**: atualizar os dois lados.
- **@OneToMany unidirecional** cria tabela extra; **@ManyToMany com List** apaga e reinsere tudo (usar **Set**).
- **Cascata** e **orphanRemoval** só em **composição**; remoção em cascata em ManyToOne/ManyToMany apaga entidade compartilhada.
- Herança: **SINGLE_TABLE** (padrão, rápida, colunas **nulas**), **JOINED** (normalizada, junções), **TABLE_PER_CLASS** (polimórficas caras). **@MappedSuperclass** não é consultável.
- Estados: **nova, gerenciada, desanexada, removida**. **merge devolve uma cópia gerenciada** (o original continua desanexado); **persist de desanexada lança exceção**.
- **find** (nulo se não existe) × **getReference** (proxy; exceção **no primeiro acesso**). Callbacks (**@PrePersist**) e ouvintes.
- **Contexto de persistência**: **cache de primeiro nível** e **unidade de trabalho**. **Dirty checking**: gerenciada alterada **grava sem chamar salvar**.
- **Flush** envia ao banco, **não confirma**. Modo **AUTO**: antes do commit e das consultas afetadas.
- **EntityManagerFactory** (cara, segura, única) × **EntityManager** (leve, **não seguro entre threads**). Em lotes, **flush e clear** periódicos.
- **JPQL** usa entidades e atributos; **parâmetros vinculados impedem injeção de SQL**. **Criteria** (filtros dinâmicos), **nativa**.
- **Update/delete em massa ignoram o contexto**: entidades desatualizadas, sem callbacks, sem cascata, **sem incrementar versão**.
- Após **rollback**, entidades **não devem ser reaproveitadas**.

## 7. Estratégias de carregamento

- **EAGER** (padrão em **ManyToOne e OneToOne**) × **LAZY** (padrão em **OneToMany e ManyToMany**). LAZY é **dica**, que o Hibernate respeita.
- **EAGER em JPQL gera consultas extras** e **não se desliga por consulta**: **mapear tudo LAZY** e decidir na consulta.
- Acesso LAZY fora do contexto → **LazyInitializationException** (típico na serialização no controlador).
- **N+1**: 100 processos + 100 consultas. Sinais: consultas repetidas no log; **testes que contam consultas**.
- Soluções: **JOIN FETCH**, **grafo de entidades** (**fetch**: não listados LAZY; **load**: seguem o mapeamento), **carga em lote**, **projeção em DTO**.
- Armadilhas do JOIN FETCH de coleções: multiplicação de linhas (o Hibernate 6 deduplica); duas **listas** → **MultipleBagFetchException**; **paginação em memória** (paginar **IDs primeiro**).
- **Open Session in View**: **ligada por padrão** no Boot (com aviso). Esconde consultas e prende conexões: **desligar**.
- **Cache de segundo nível**: dados de referência. **Cache de consultas** guarda só IDs. Alterações externas o desatualizam.
- **readOnly** evita fotografias e flush. **Projeções** (records) são o caminho para listagens.
- Correção: LAZY fora da transação lê **outro momento**; bidirecionais em JSON → **recursão infinita**; usar **contagem/existência**, não carregar a coleção.

## 8. Spring Data JPA

- **Repository** → **CrudRepository** / **ListCrudRepository** → **PagingAndSortingRepository** (**não estende mais o CRUD desde a 3.0**) → **JpaRepository**.
- Métodos padrão **transacionais** (leitura com **readOnly**); cada chamada é uma transação, salvo transação do serviço.
- **save**: nova → **persist**; senão → **merge** (**usar o retorno**). Nova = **ID nulo** (ou versão nula). ID atribuído antes faz **consulta extra**: usar **@Version** ou **Persistable**.
- **Consultas derivadas** (atributo inexistente **falha na partida**). **@Query** (JPQL ou nativa); alteração exige **@Modifying** e transação.
- **Projeções** por interface ou record (**abertas** carregam a entidade). **Specifications** e **Query by Example**. **@EntityGraph**, **@Lock**.
- **Pageable** (página **começa em 0**). **Page** faz **contagem extra**; **Slice** busca **um a mais**, sem contagem.
- **Offset** é caro em páginas altas e **pula ou repete** itens; **paginação por chave (cursor)** usa o índice. **Rolagem por janelas** (3.1). **Ordenação com desempate único.**
- Web: tamanho máximo padrão **2.000** (reduzir); **ordenação só por atributos conhecidos**.

## 9. Persistência e regras de negócio

- **Fowler (2002)**: **repositório** (coleção do domínio), **mapeador de dados** (o JPA), **active record**, **unidade de trabalho** e **mapa de identidade** (o contexto). **DAO** é orientado à tabela.
- **Agregado (Evans)**: unidade de consistência com **raiz**. **Um repositório por raiz**; outros agregados **pelo ID**; **uma transação, um agregado**.
- Eventos de domínio publicados **só ao chamar save ou delete**.
- **Modelo anêmico** (criticado) × **rico** (método **arquivar** protege a invariante). O serviço **coordena**.
- Exemplo: **Lei 14.133, art. 125** (aditivos até **25%**; reforma, **50%**). Dois aditivos simultâneos = **distorção de escrita** → **versão na raiz**.
- Validação em camadas: **formato (400)**, **invariantes**, **restrições do banco** (violação de unicidade → **409**).
- **Propagação**:
  - **REQUIRED** (padrão);
  - **REQUIRES_NEW** (independente; **segunda conexão**);
  - **MANDATORY**, **SUPPORTS**, **NOT_SUPPORTED**, **NEVER**;
  - **NESTED** (savepoint).
- **Rollback** em não verificadas e erros. **Armadilha**: o interno marca rollback, o externo captura e segue → **UnexpectedRollbackException**. **Capturar não apaga a marca.**
- **Proxy**: chamada **interna à classe** e métodos **privados** ignoram a anotação.
- **readOnly é otimização, não segurança.**
- **Efeitos externos depois do commit** (outbox ou ouvinte transacional).
- **Auditoria** (@CreatedBy...), **Hibernate Envers** (revisões), **@SoftDelete** (6.4). Histórico sustenta a **prestação de contas** (LGPD, art. 6º, X).
