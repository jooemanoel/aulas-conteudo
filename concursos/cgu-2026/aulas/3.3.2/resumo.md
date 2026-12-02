# 3.3.2 SQL e desempenho

## 1. Definição, manipulação, controle de acesso e transações

- **ISO/IEC 9075 (2023)**: acrescentou **grafos de propriedades**, **tipo JSON**, GREATEST/LEAST (opcionais).
- **DDL** (CREATE, ALTER, DROP), **DML** (INSERT, UPDATE, DELETE, SELECT), **DCL** (**GRANT, REVOKE**), controle de transações (**COMMIT, ROLLBACK, SAVEPOINT**).
- **Visão** (consulta com nome; restringe o que se vê) × **visão materializada** (guarda o resultado; **envelhece**).
- **DELETE** (linhas, com filtro, **gatilhos**, desfazível) × **TRUNCATE** (tudo, rápido, **DDL**; desfazível no Postgres, **commit implícito** no Oracle e MySQL) × **DROP** (a tabela).
- **MERGE**; **ON CONFLICT** (Postgres; cargas repetíveis); **RETURNING**.
- **WITH GRANT OPTION** permite repassar; **REVOKE CASCADE** retira os repasses; **RESTRICT** falha se houver dependentes. Privilégios **em papéis**. Postgres **15**: público **não cria** no esquema public.
- **Usuário de migração ≠ usuário da aplicação** (injeção não descarta tabelas); **privilégios padrão** para objetos futuros.
- **RLS (Postgres)**: políticas filtram linhas; **superusuários nunca** se submetem; o **dono só se forçado**. Privilégios por coluna e visões. **LGPD, art. 46.**
- **Autocommit** por padrão (JDBC). **Savepoint**. No Postgres, erro deixa a transação **abortada** até o rollback.

## 2. Consultas

- **Ordem lógica**: **FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → limite**. WHERE **não vê apelidos nem agregações**; ORDER BY vê apelidos.
- **BETWEEN inclui os extremos**; LIKE: **% qualquer sequência**, **_ um caractere**. **AND tem precedência sobre OR** (usar parênteses).
- Junções: **INNER**, **LEFT/RIGHT**, **FULL**, **CROSS** (cartesiano), autojunção, **NATURAL** (quebra com colunas de mesmo nome).
- **Filtro da tabela da direita no WHERE transforma LEFT em INNER**: colocar no **ON**.
- **Semijunção** (EXISTS/IN) e **antijunção** (**NOT EXISTS** ou LEFT com chave nula).
- Colunas fora de agregação **no GROUP BY**. **HAVING filtra grupos; WHERE, linhas.** **FILTER** ou CASE na agregação. **ROLLUP, CUBE**.
- **Janela (2003)**: **OVER** com partição e ordem; **ROW_NUMBER**, **RANK (1, 1, 3)**, **DENSE_RANK (1, 1, 2)**, **LAG/LEAD**, acumulado.
- Subconsultas: **escalar** (mais de uma linha **falha**), lista, **tabela derivada**, **correlacionada**. **EXISTS** ignora o que é selecionado. **> ALL vazio = verdadeiro; > ANY vazio = falso.**
- **WITH**: no Postgres **12+**, CTE usada uma vez é **incorporada** (MATERIALIZED força). **WITH RECURSIVE (1999)**: **âncora + parte recursiva** com UNION; **ciclos** exigem detecção ou limite.

## 3. Índices e planos de execução

- **Árvore B+** (padrão: igualdade, intervalo, ordenação, prefixo); **hash** (só igualdade); **GIN** (texto, listas, JSON); **BRIN** (tabelas enormes em ordem física).
- **Índice agrupado** (SQL Server, InnoDB): **um por tabela**. No Postgres, a tabela **não tem ordem**.
- **Composto**: a **ordem das colunas decide** (órgão e data não serve, em regra, a filtro só por data). **Igualdade antes de intervalo.** **Skip scan** no Postgres **18** (2025).
- **Índice de cobertura** (INCLUDE) → **index-only scan**.
- **Função na coluna** (ano da data, UPPER) ou **conversão implícita** anulam o índice: reescrever como **intervalo** ou **índice de expressão**.
- **Seletividade**: devolve metade da tabela → **varredura sequencial** é melhor. **Índice parcial.**
- Índice **custa na escrita**. **O Postgres não indexa a FK automaticamente** (exclusão do pai lê a filha inteira).
- **Otimizador por custo**, com **estatísticas** (**ANALYZE**). Estatística velha → plano ruim; colunas correlacionadas → **estatísticas estendidas**.
- **EXPLAIN** (estimado, sem executar); **ANALYZE** (**executa**: em UPDATE/DELETE, dentro de transação desfeita); **BUFFERS**.
- Acesso: **sequencial**, **índice**, **somente índice**, **mapa de bits**.
- Junções: **laços aninhados** (externo pequeno, com índice), **hash** (só igualdade, grandes volumes), **merge** (entradas ordenadas).
- Sinais: **estimado ≠ real**, muitas linhas **descartadas pelo filtro**, ordenação **no disco**.
- Comandos preparados: **5 planos específicos**, depois talvez **genérico** (ruim com distribuição desigual).

## 4. Nulos e duplicações

- **Nulo** = ausência; **lógica de três valores**. **= NULL nunca é verdadeiro**: usar **IS NULL**. **IS DISTINCT FROM** trata nulos como iguais.
- **TRUE OR desconhecido = TRUE**; **FALSE AND desconhecido = FALSE**; o resto fica desconhecido.
- **NOT IN com um nulo na lista não devolve nada**: usar **NOT EXISTS**.
- Agregações **ignoram nulos**; **COUNT(*) conta linhas**, COUNT(coluna) só preenchidos. **COALESCE antes da média muda o resultado.** **SUM de nada é nulo.** No LEFT JOIN, **contar a chave da direita**.
- Nulo **se propaga**; **COALESCE**, **NULLIF** (evita divisão por zero). **No Oracle, texto vazio é nulo.**
- Ordenação: nulos **por último** (Postgres, Oracle) ou **primeiro** (MySQL, SQL Server); **NULLS FIRST/LAST**. No GROUP BY, **um grupo só**.
- **Unicidade**: nulos **distintos** (vários permitidos), exceto **SQL Server**; **NULLS NOT DISTINCT** (padrão 2023, Postgres 15).
- Duplicação vem de **falta de restrição**, **operações de conjunto** (**UNION elimina, UNION ALL não**; INTERSECT; **EXCEPT/MINUS**) e **multiplicação nas junções** (somar o contrato por pagamento infla o total): **agregar antes de juntar**.
- **DISTINCT para esconder repetição é sintoma, não correção.**
- Achar: **GROUP BY + HAVING COUNT > 1**. Remover: **ROW_NUMBER** e excluir > 1. **Normalizar antes** (CNPJ com pontuação).

## 5. Diagnóstico e efeitos na aplicação

- **Peso = tempo médio × execuções.** **pg_stat_statements**, log de lentas, **auto_explain**, rastros.
- Analisar com **volume e distribuição reais**.
- Causas: **índice ausente ou anulado**, trazer **colunas e linhas demais**, **N+1**, **paginação profunda**, **estatísticas velhas**, **espera por bloqueio** (plano bom, problema de concorrência).
- **Linha a linha é lento**: comando sobre o conjunto ou **lote JDBC** (Hibernate não agrupa com IDENTITY); **COPY**.
- Consulta lenta **segura conexão** → **pool esgota** → **falha em cascata**. Banco é compartilhado. Resultados enormes **estouram a memória** (paginação, fetch size, limpar o contexto).
- **statement_timeout**, **idle_in_transaction_session_timeout**; prazo da consulta **menor que o de quem chama**; **não repetir** timeout por sobrecarga.
- Alternativas: cache, **réplica de leitura**, base analítica, **visões materializadas**.
- Exemplo: filtro pelo **ano extraído da data** → reescrever como **intervalo** + índice composto **órgão e data**.
