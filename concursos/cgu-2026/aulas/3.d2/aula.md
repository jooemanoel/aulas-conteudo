# Discursiva 2 · Pagamento em duplicidade numa integração por mensagens

Treino da situação-problema de conhecimentos específicos: até 60 linhas, 70 pontos. A questão trata de comunicação assíncrona entre serviços: entrega de mensagens, idempotência, escrita dupla e resiliência diante de falhas de rede.

## 1. Enunciado

> O sistema de um auxílio emergencial fictício foi dividido em dois serviços. O serviço de Concessão autoriza os pedidos e publica um evento num intermediário de mensagens configurado com entrega *pelo menos uma vez*. O serviço de Pagamentos consome o evento e chama a API do banco pagador, que costuma demorar nos horários de pico. Em um mês, a auditoria encontrou 312 beneficiários pagos em duplicidade e 41 pedidos autorizados que nunca foram pagos. Os trechos de código são os seguintes.

```java
// Serviço de Concessão
@Transactional
public void autorizar(Long pedidoId) {
    Pedido p = pedidos.findById(pedidoId).orElseThrow();
    p.setStatus(Status.AUTORIZADO);
    pedidos.save(p);
    mensageria.publicar(new PagamentoAutorizado(p.getId(), p.getCpf(), p.getValor()));
}

// Serviço de Pagamentos
@RabbitListener(queues = "pagamentos")
public void pagar(PagamentoAutorizado evento) {
    // tempo limite de 30 s; em caso de erro, 5 novas tentativas imediatas
    banco.transferir(evento.cpf(), evento.valor());
    pagamentos.save(new Pagamento(evento.pedidoId(), Instant.now()));
}
```

Considerando a situação hipotética apresentada, redija um texto dissertativo acerca da confiabilidade da integração entre os serviços. Em seu texto, aborde os seguintes aspectos:

1. as causas prováveis dos pagamentos em duplicidade;
2. as causas prováveis dos pedidos autorizados e não pagos e o padrão de projeto adequado para evitá-las;
3. as medidas para que o processamento de mensagens repetidas não produza efeitos duplicados;
4. as práticas de resiliência adequadas à chamada ao banco e ao monitoramento da integração.

*Até 60 linhas. Valor: 70 pontos.*

## 2. Plano de resolução

### Leitura do comando

Os dois sintomas da situação têm causas opostas:

- **duplicidade:** a mensagem foi processada mais de uma vez;
- **pedido não pago:** a mensagem nunca saiu.

O aspecto 1 pede a explicação da repetição; o aspecto 3, a solução dela (idempotência). O aspecto 2 pede a causa da perda (escrita dupla) e a solução (outbox). O aspecto 4 pede resiliência e observabilidade.

No código, as pistas são:

| Trecho | Problema |
| --- | --- |
| Entrega *pelo menos uma vez* | O consumidor pode receber a mesma mensagem mais de uma vez |
| `transferir` antes de `save`, sem verificação prévia | Se o serviço cai entre os dois, a mensagem volta e o pagamento se repete |
| Tempo limite de 30 s e 5 tentativas imediatas | O banco pode ter pago mesmo sem responder a tempo; a nova tentativa paga de novo |
| `save` e `publicar` na mesma transação local | O banco de dados e o intermediário são recursos distintos: um pode confirmar e o outro falhar |

### Esqueleto

| Bloco | Linhas | Conteúdo |
| --- | --- | --- |
| Introdução | 3 | Sistemas distribuídos falham parcialmente; a entrega exatamente uma vez não é garantida |
| Aspecto 1 | 12 | Entrega pelo menos uma vez; queda antes da confirmação; tempo limite com pagamento efetivado |
| Aspecto 2 | 14 | Escrita dupla; publicação perdida após a confirmação no banco, ou o inverso; padrão outbox transacional |
| Aspecto 3 | 13 | Consumidor idempotente; chave natural (`pedidoId`); restrição de unicidade; registro antes do efeito; chave de idempotência enviada ao banco |
| Aspecto 4 | 14 | Tempo limite adequado; nova tentativa com recuo exponencial e variação aleatória; disjuntor; fila de mensagens mortas; métricas, rastreamento e conciliação |
| Conclusão | 3 | Projetar para a falha |

### O que não pode faltar

- **Entrega pelo menos uma vez:** garante que a mensagem não se perde, mas admite repetição. A responsabilidade de não duplicar é do consumidor.
- **Tempo limite não significa falha:** o banco pode ter concluído a transferência sem responder a tempo.
- **Escrita dupla:** gravar no banco de dados e publicar no intermediário não é atômico. A anotação `@Transactional` não alcança o intermediário.
- **Outbox transacional:** grava o evento numa tabela de saída na mesma transação do pedido, e um processo separado publica e marca como enviado. O resultado é entrega pelo menos uma vez, por isso o consumidor precisa ser idempotente.
- **Idempotência:** processar a mesma mensagem duas vezes produz o mesmo efeito que processar uma vez. Ela se faz com restrição de unicidade sobre o `pedidoId` e com **chave de idempotência** na API do banco.
- **Resiliência:** novas tentativas com **recuo exponencial e variação aleatória (jitter)**, só para erros transitórios; **disjuntor (circuit breaker)**; **fila de mensagens mortas**; **conciliação** periódica com o extrato do banco.

### Erros que tiram ponto

- Propor "configurar entrega exatamente uma vez no intermediário" como solução completa: o efeito externo (a transferência) continua podendo repetir.
- Propor transação distribuída (two-phase commit) com o banco pagador, que não participa dela.
- Tratar o tempo limite como prova de que o pagamento não ocorreu.

## 3. Resposta

Em sistemas distribuídos, as falhas são parciais: um serviço pode concluir uma operação e cair antes de registrá-la, e a rede pode perder a resposta de uma chamada bem-sucedida. A integração descrita não foi projetada para essas situações, o que explica tanto os pagamentos em duplicidade quanto os pedidos não pagos.

A duplicidade tem duas causas prováveis. A primeira é a própria garantia de entrega pelo menos uma vez: se o serviço de Pagamentos efetua a transferência e cai antes de confirmar o consumo da mensagem, o intermediário a reentrega, e a transferência se repete, porque o código não verifica se o pedido já foi pago. A segunda é a política de novas tentativas: quando o banco demora mais de trinta segundos, a chamada é tratada como falha, mas a transferência pode ter sido concluída, e as tentativas imediatas geram novos pagamentos.

Os pedidos não pagos decorrem do problema da escrita dupla. O serviço de Concessão grava o pedido no banco de dados e publica o evento no intermediário, que são recursos distintos, sem atomicidade entre eles. A anotação transacional abrange apenas o banco de dados: se a publicação falhar após a confirmação da transação, ou se o serviço cair entre as duas operações, o pedido fica autorizado sem que o evento exista. O padrão adequado é a caixa de saída transacional (outbox): o evento é gravado numa tabela de saída na mesma transação que altera o pedido, e um processo independente lê essa tabela, publica os eventos e os marca como enviados. Assim, o evento só existe se o pedido for autorizado, e não se perde, embora possa ser publicado mais de uma vez.

Por isso, o consumidor deve ser idempotente, de modo que processar a mesma mensagem repetidas vezes produza o mesmo efeito que processá-la uma única vez. O identificador do pedido serve como chave natural. Antes de pagar, o serviço registra o pagamento como pendente, numa tabela com restrição de unicidade sobre esse identificador; se o registro já existir, a mensagem é descartada ou apenas confirmada. Além disso, a chamada ao banco deve enviar uma chave de idempotência derivada do pedido, para que o próprio banco recuse a segunda transferência quando a resposta da primeira se perder.

A chamada ao banco também exige práticas de resiliência. As novas tentativas devem limitar-se a erros transitórios e seguir recuo exponencial com variação aleatória, para não sobrecarregar o banco justamente nos horários de pico. Um disjuntor deve interromper as chamadas quando a taxa de falhas for alta, e as mensagens que esgotarem as tentativas devem seguir para uma fila de mensagens mortas, para análise. Quanto ao monitoramento, convém acompanhar métricas como o tempo de resposta do banco, a idade das mensagens na fila e o volume da fila de mensagens mortas, usar rastreamento distribuído com identificador de correlação e, sobretudo, conciliar periodicamente os pedidos autorizados com os pagamentos confirmados no extrato do banco. Essa conciliação teria revelado as duplicidades e as omissões antes da auditoria.

Em síntese, a integração confiável não depende de uma garantia de entrega perfeita, mas da combinação de outbox, idempotência, resiliência e conciliação.

## 4. Padrão de correção

| Aspecto | Pontos | Para nota máxima |
| --- | --- | --- |
| Apresentação e estrutura textual | 7,00 | Texto dissertativo, sem tópicos, com introdução, um bloco por aspecto e conclusão |
| 1. Duplicidade | 14,00 | Entrega pelo menos uma vez com queda antes da confirmação; tempo limite com transferência efetivada; ausência de verificação |
| 2. Pedidos não pagos | 17,00 | Escrita dupla explicada; alcance da transação local; outbox descrito, com a consequência de reentrega |
| 3. Idempotência | 16,00 | Conceito; chave natural com unicidade; registro antes do efeito; chave de idempotência no banco |
| 4. Resiliência e monitoramento | 16,00 | Recuo exponencial só para erros transitórios; disjuntor; fila de mensagens mortas; métricas e rastreamento; conciliação |

Nota da questão: NQ2 = NC − 14 × NE ÷ TL.
