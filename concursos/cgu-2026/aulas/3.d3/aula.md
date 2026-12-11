# Discursiva 3 · Relatório lento e saldo inconsistente

Treino da situação-problema de conhecimentos específicos: até 60 linhas, 70 pontos. A questão junta desempenho de acesso a dados (consultas N+1, índices e consultas que não usam o índice) com concorrência e integridade no banco.

## 1. Enunciado

> O sistema de acompanhamento de convênios de um ministério fictício tem dois problemas. O relatório de valores pagos por unidade da Federação leva mais de quatro minutos para São Paulo, que tem cerca de 5 mil convênios. Além disso, a conta de saldo de alguns convênios ficou com valor incompatível com as parcelas liberadas: em dois casos, duas liberações feitas no mesmo segundo, por operadores diferentes, debitaram o saldo uma vez só. Os trechos de código e a consulta mais executada são os seguintes.

```java
// Relatório (JPA, parcelas mapeadas com carregamento preguiçoso)
double total = 0;
for (Convenio c : convenios.findByUf(uf)) {
    for (Parcela p : c.getParcelas()) {
        total += p.getValor();
    }
}

// Liberação de parcela
public void liberar(Long contaId, double valor) {
    Conta conta = contas.findById(contaId).orElseThrow();
    conta.setSaldo(conta.getSaldo() - valor);
    contas.save(conta);
}
```

```sql
SELECT * FROM parcela
WHERE convenio_id = ? AND EXTRACT(YEAR FROM data_pagamento) = 2026;
-- índice existente: parcela(data_pagamento)
```

Considerando a situação hipotética apresentada, redija um texto dissertativo acerca do desempenho e da consistência do acesso a dados no sistema. Em seu texto, aborde os seguintes aspectos:

1. a causa da lentidão do relatório e a forma de corrigi-la;
2. as limitações da consulta SQL apresentada e do índice existente, com proposta de melhoria;
3. a causa da inconsistência do saldo e duas formas de evitá-la;
4. as regras de modelagem e de integridade que reforçariam a consistência dos dados.

*Até 60 linhas. Valor: 70 pontos.*

## 2. Plano de resolução

### Leitura do comando

O enunciado pede quatro diagnósticos com solução. O aspecto 3 exige **duas** formas: quem dá uma só perde parte dos pontos.

| Aspecto | Diagnóstico | Solução |
| --- | --- | --- |
| 1 | Problema N+1: 1 consulta de convênios + 5 mil consultas de parcelas, e soma feita na aplicação | Agregar no banco (`SUM ... GROUP BY`) ou carregar em lote (`JOIN FETCH`, `@EntityGraph`, consulta de projeção) |
| 2 | Função sobre a coluna impede o uso do índice; índice só por data não atende o filtro por convênio; `SELECT *` | Intervalo de datas; índice composto `(convenio_id, data_pagamento)`; colunas necessárias; conferir o plano com `EXPLAIN` |
| 3 | Atualização perdida: ler, calcular e gravar sem controle de concorrência | Bloqueio otimista (`@Version`), bloqueio pessimista (`SELECT ... FOR UPDATE`) ou atualização atômica condicional |
| 4 | `double` para dinheiro; nada impede saldo negativo; saldo sem rastro | `DECIMAL`/`BigDecimal`; restrição `CHECK`; chaves estrangeiras; movimentos registrados e saldo conciliável |

### Esqueleto

| Bloco | Linhas | Conteúdo |
| --- | --- | --- |
| Introdução | 3 | Os dois problemas vêm de deixar para a aplicação o que o banco faz melhor |
| Aspecto 1 | 12 | N+1 explicado com números; agregação no banco ou busca em lote |
| Aspecto 2 | 13 | Consulta não "sargável"; índice composto na ordem certa; `SELECT *`; plano de execução |
| Aspecto 3 | 15 | Atualização perdida passo a passo; bloqueio otimista; bloqueio pessimista ou atualização atômica |
| Aspecto 4 | 12 | Tipo decimal; `CHECK`; chaves estrangeiras; registro dos movimentos |
| Conclusão | 3 | Desempenho e consistência dependem do desenho do acesso a dados |

### O que não pode faltar

- **N+1:** com carregamento preguiçoso, cada `getParcelas()` dispara uma consulta. Para 5 mil convênios, são 5.001 idas ao banco.
- **Consulta que não usa o índice:** aplicar função à coluna (`EXTRACT(YEAR FROM data_pagamento)`) impede, em regra, o uso do índice sobre ela. A reescrita usa intervalo: `data_pagamento >= '2026-01-01' AND data_pagamento < '2027-01-01'`.
- **Índice composto:** a coluna de igualdade (`convenio_id`) vem primeiro, e a de intervalo (`data_pagamento`) em seguida.
- **Atualização perdida (lost update):** duas transações leem o mesmo saldo, cada uma subtrai o seu valor e a última gravação apaga a primeira.
- **Soluções:** **bloqueio otimista** com coluna de versão (a segunda gravação falha e é repetida); **bloqueio pessimista** (`SELECT ... FOR UPDATE`); ou **atualização atômica** `UPDATE conta SET saldo = saldo - ? WHERE id = ? AND saldo >= ?`.
- **Dinheiro em ponto flutuante** gera erros de arredondamento: usar `DECIMAL` no banco e `BigDecimal` em Java.

### Erros que tiram ponto

- Propor "aumentar o servidor" ou "pôr cache" sem explicar o N+1.
- Dizer que `@Transactional` sozinho resolve a atualização perdida: no nível de isolamento padrão da maioria dos bancos (*read committed*), a anomalia continua possível.
- Propor `synchronized` no método Java: não funciona com mais de uma instância da aplicação.

## 3. Resposta

Os dois problemas do sistema de convênios têm origem comum: a aplicação assume tarefas que o banco de dados executa de forma mais eficiente e segura, como agregar valores e controlar o acesso concorrente aos registros.

A lentidão do relatório decorre do problema conhecido como N+1 consultas. Como as parcelas são carregadas de forma preguiçosa, o código executa uma consulta para obter os convênios e, depois, uma consulta adicional para as parcelas de cada um deles. Para São Paulo, são mais de cinco mil idas ao banco, além da transferência de todas as parcelas para a memória apenas para somá-las. A correção mais eficiente é calcular o total no próprio banco, com uma consulta que some os valores das parcelas dos convênios da unidade da Federação. Se o detalhamento por convênio for necessário, as parcelas devem ser obtidas em lote, com junção na mesma consulta ou carregamento em grupo.

A consulta SQL também é ineficiente. Ao aplicar uma função sobre a coluna da data, ela impede, em regra, que o otimizador use o índice dessa coluna. Além disso, o índice existente considera apenas a data, enquanto o filtro mais seletivo é o convênio. A consulta deve ser reescrita com intervalo, exigindo data maior ou igual a 1º de janeiro de 2026 e menor que 1º de janeiro de 2027, e apoiada por índice composto por convênio e data, nessa ordem, já que a igualdade precede o intervalo. Convém, ainda, selecionar apenas as colunas necessárias, em vez de todas, e conferir o plano de execução antes e depois da mudança.

A inconsistência do saldo é uma atualização perdida. As duas liberações leram o mesmo saldo, cada uma subtraiu o seu valor na memória e gravou o resultado, de modo que a segunda gravação sobrescreveu a primeira. A anotação transacional, no nível de isolamento usual, não impede essa anomalia. Uma primeira solução é o bloqueio otimista: a tabela ganha uma coluna de versão, verificada na gravação, e a transação que encontra versão diferente falha e é repetida com o saldo atualizado. Uma segunda solução é a atualização atômica no banco, que subtrai o valor diretamente na instrução de atualização e só a executa se o saldo for suficiente. O bloqueio pessimista da linha, durante a leitura, também resolveria, ao custo de maior espera em momentos de concorrência intensa.

A modelagem pode reforçar essas garantias. Valores monetários devem ser armazenados em tipo decimal de precisão fixa, e não em ponto flutuante, que produz erros de arredondamento. Uma restrição de verificação deve impedir saldo negativo, e chaves estrangeiras devem garantir que cada parcela pertença a um convênio existente. Por fim, cada liberação deve ser registrada como movimento, com data, valor e responsável, de modo que o saldo possa ser recalculado e conciliado, o que facilita detectar e corrigir divergências.

Portanto, agregação no banco, índices adequados, controle de concorrência e restrições de integridade resolvem os dois problemas e previnem sua repetição.

## 4. Padrão de correção

| Aspecto | Pontos | Para nota máxima |
| --- | --- | --- |
| Apresentação e estrutura textual | 7,00 | Texto dissertativo, sem tópicos, com introdução, um bloco por aspecto e conclusão |
| 1. Lentidão | 15,00 | N+1 explicado; agregação no banco ou busca em lote |
| 2. Consulta e índice | 15,00 | Função sobre a coluna; reescrita com intervalo; índice composto na ordem certa; colunas necessárias ou plano de execução |
| 3. Saldo | 18,00 | Atualização perdida explicada; limite do isolamento padrão; duas soluções corretas e descritas |
| 4. Modelagem e integridade | 15,00 | Tipo decimal; restrição de saldo; chaves estrangeiras; registro de movimentos |

Nota da questão: NQ2 = NC − 14 × NE ÷ TL.
