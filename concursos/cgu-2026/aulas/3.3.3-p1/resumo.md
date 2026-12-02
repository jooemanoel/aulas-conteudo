# 3.3.3 Fluxos e interoperabilidade (parte 1)

## 1. Ingestão, transformação e carga

- Na extração: **não prejudicar a origem** (**réplica**, janela de baixa demanda, fluxo de mudanças) e **consistência** (tabelas relacionadas **na mesma transação**, com **instantâneo**).
- **Área de preparação (staging)**: desacopla as etapas; **guardar o bruto** permite reprocessar e **provar o recebido**.
- **Carga**: **acréscimo** (fatos imutáveis), **substituição**, **mesclagem** (MERGE). Desligar restrições acelera, mas exige **validar antes**. **Publicação atômica** (troca de tabela ou partição).
- **Data warehouse (Inmon)**: **orientado por assunto, integrado, variável no tempo, não volátil**. **Chave substituta** no destino.
- **Dimensões que mudam lentamente (Kimball)**: **tipo 1** sobrescreve (**perde a história**), **tipo 2** cria **nova linha com vigência**, **tipo 3** guarda **só o valor anterior**.
- Exemplo: unidade que mudou de ministério em julho. Com o **tipo 1**, os totais fechados **mudam**; com o **tipo 2**, ficam estáveis.

## 2. ETL e ELT

- **ETL**: transforma **antes** da carga, fora do destino; o destino recebe dados limpos.
- **ELT**: carrega o **bruto** e transforma **dentro do destino** (SQL; **dbt**). Vantagens: **reaplicar regras sem extrair**, perguntas novas, escala. Desvantagens: **dados pessoais chegam brutos**, custo, risco de virar depósito.
- **ETL** continua útil se o **sensível não deve chegar** ao destino. Na prática, **combinam-se**.
- **Esquema na escrita** (armazém) × **na leitura** (lago). **Lakehouse**: Parquet + camada de tabela (**Iceberg, Delta Lake**).
- **Medalhão**: **bronze** (bruto), **prata** (limpo e integrado), **ouro** (agregado para uso).
- Exemplo da **folha**: descartar nomes, endereços e contas **antes da carga**; o cruzamento só precisa de **CPF, órgão e valor**.

## 3. Lote e fluxo, completo e incremental

- **Tempo do evento** × **tempo de processamento**: eventos chegam **fora de ordem**.
- Janelas: **fixa (tumbling)** (sem sobreposição), **deslizante** (sobrepostas), **de sessão** (por **inatividade**, tamanho variável).
- **Marca d'água**: estima que os anteriores já chegaram; atrasados são descartados, tolerados ou desviados. **Latência × completude.**
- **Pontos de verificação** dão **exatamente uma vez no estado interno**; no destino externo, depende de escrita idempotente.
- **Lambda (Marz)**: lote + velocidade (**dois códigos**). **Kappa (Kreps, 2014)**: só fluxo, reprocessa **relendo o registro**.
- **Completa**: simples, **capta exclusões**. **Incremental**: única viável em grande volume.
- **Marca de nível máximo (high watermark)**, armadilhas:
  - **exclusões**;
  - **transações longas** (linha visível só após o commit escapa; no Postgres, **now() é o início da transação**): **sobreposição + carga idempotente**;
  - **empates** na precisão: **>=** com idempotência ou marca **data + ID**;
  - **disciplina da origem** (script que não atualiza a data).
- **CDC pelo registro de transações (Debezium)** resolve todas: **instantâneo inicial** + mudanças.
- Sem CDC: **comparar com o arquivo anterior** por chave e resumo. **Conciliação completa periódica.**

## 4. APIs, contratos e formatos

- Exportação grande: **assíncrona (202 + acompanhamento)**. Incremental: **alterados desde** + **exclusões**. **OpenAPI 3.2 (set/2025)** descreve **sequências** (JSON em linhas, SSE).
- **Contrato de dados**: esquema, significado, chaves, **regras de qualidade**, periodicidade, responsável e política de mudança, **verificáveis automaticamente**.
- **CSV (RFC 4180, informativa)**: cabeçalho **opcional**; mesmo número de campos; campo com vírgula, aspas ou quebra **entre aspas**; **aspas duplicadas**. **Registro pode ocupar várias linhas**: ler com leitor que respeite aspas. No Brasil, **ponto e vírgula**. **Injeção de fórmulas** (=, +, −, @): neutralizar.
- **JSON (RFC 8259)**: **UTF-8 sem BOM**; nomes **deveriam ser únicos**; **sem infinito nem NaN**; inteiros seguros até **2⁵³**: chave de **NF-e (44 dígitos)** e valores exatos **como texto** ou centavos. **JSON em linhas** para grandes volumes. **JSON Schema** (adotado integralmente na **OpenAPI 3.1**).
- **XML (W3C 1.0, 5ª ed., 2008)**: **bem formado** (sintaxe: raiz única, marcas fechadas) × **válido** (obedece ao **XSD**). **Espaços de nomes.**
  - **DOM** (na memória) × **SAX** (empurra) × **StAX** (puxa). **XXE**: **desabilitar DTD**.
- **NF-e (Ajuste Sinief 7/2005)**: esquema prova **estrutura**; assinatura prova **autoria e integridade**; **nenhuma prova preço correto**.
- **Parquet**: binário, **colunar**, **grupos de linhas**, rodapé com **mínimo, máximo e nulos**. **Projeção** e **descarte por estatísticas**; **decimal exato**. Limites: **imutável**, **arquivos pequenos** em fluxo, ilegível. Serve à **análise**; troca de registros → JSON ou **Avro**.

## 5. Qualidade, rastreabilidade, conciliação e repetição segura

- **ISO/IEC 25012 (2008)**: **15 características**. Inerentes: **exatidão, completude, consistência, credibilidade, atualidade**. Dependentes do sistema: **disponibilidade, portabilidade, recuperabilidade**. Ambas: as **sete restantes**, inclusive **rastreabilidade**.
- **Volume e atualidade** pegam o que a validação por linha não vê. **Quarentena até um limite; acima, interromper** (30% de rejeição = mudança de formato).
- **Totais de controle**: **contagem**, **total financeiro** e **total de verificação** (soma sem sentido aritmético, detecta troca).
- **Lidos = gravados + rejeitados + descartados.** Rodapé com totais (**Febraban**) detecta **truncamento**; hash detecta corrupção.
- **Repetição segura (idempotência)**: **mesclagem pela chave**, **substituição por partição**, **publicação atômica**, **registro de arquivos pelo hash**.
- **Transformação determinística** (data de referência como **parâmetro**). **A marca só avança depois de confirmar** os dados.
- Exemplo: 120 mil lidos = 119.995 gravados + **5 na quarentena**; arquivo reenviado com outro nome é **barrado pelo hash**.
