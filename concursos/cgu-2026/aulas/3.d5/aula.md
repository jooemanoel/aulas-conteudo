# Discursiva 5 · A implantação de sexta-feira

Treino da situação-problema de conhecimentos específicos: até 60 linhas, 70 pontos. A questão parte de um incidente de implantação e cobra testes, entrega contínua, mudanças de banco compatíveis com a reversão, observabilidade e a análise pós-incidente.

## 1. Enunciado

> Numa sexta-feira, às 19 horas, a equipe de um sistema fictício de agendamento de perícias implantou nova versão em produção. Um desenvolvedor gerou o pacote na própria máquina, copiou-o para os servidores e executou um script de banco que renomeou a coluna `data_pericia` para `data_agendamento`. A nova versão falhou ao gravar agendamentos. Ao tentar voltar à versão anterior, a equipe descobriu que ela também não funcionava, pois esperava a coluna antiga. O sistema ficou indisponível por seis horas, e a equipe só soube do problema pelas reclamações dos cidadãos nas redes sociais. O sistema tem poucos testes unitários, e o ambiente de homologação usa uma versão do banco diferente da de produção.

Considerando a situação hipotética apresentada, redija um texto dissertativo acerca da entrega e da operação do sistema. Em seu texto, aborde os seguintes aspectos:

1. as falhas no processo de entrega que contribuíram para o incidente;
2. a estratégia de testes que reduziria o risco de falhas como essa;
3. as práticas de implantação e de mudança no banco de dados que permitiriam reverter a versão com segurança;
4. a observabilidade e o tratamento do incidente após a recuperação do sistema.

*Até 60 linhas. Valor: 70 pontos.*

## 2. Plano de resolução

### Leitura do comando

A situação acumula falhas de propósito. A tarefa é agrupá-las nos quatro aspectos sem repetir: o aspecto 1 diagnostica o processo, e os aspectos 2 a 4 propõem soluções. O ponto técnico mais fino é o aspecto 3: a reversão falhou porque a mudança no banco **quebrou a compatibilidade com a versão anterior**. A resposta esperada é o padrão **expandir e contrair** (*expand and contract*, ou *parallel change*).

### Esqueleto

| Bloco | Linhas | Conteúdo |
| --- | --- | --- |
| Introdução | 3 | O incidente nasce do processo, não de uma pessoa |
| Aspecto 1 | 12 | Build manual e não reprodutível; sem pipeline nem homologação fiel; mudança destrutiva no banco; horário de baixa cobertura; sem plano de reversão |
| Aspecto 2 | 13 | Pirâmide de testes; testes de integração com o mesmo banco (contêineres); testes das migrações; testes de ponta a ponta nos fluxos críticos; pipeline que bloqueia a implantação |
| Aspecto 3 | 15 | Mesmo artefato promovido entre ambientes; migrações versionadas; expandir e contrair; canário ou azul-verde; chaves de funcionalidade |
| Aspecto 4 | 13 | Métricas, logs e rastreamento; alertas por sintoma ligados a SLO; análise pós-incidente sem culpa, com ações e prazos |
| Conclusão | 3 | Entregar com frequência e com segurança |

### O que não pode faltar

- **Build reprodutível em pipeline:** o artefato é gerado uma vez, versionado e **promovido** entre homologação e produção. Nada de pacote gerado em máquina pessoal.
- **Homologação parecida com a produção:** mesma versão de banco, dados mascarados ou sintéticos.
- **Testes:** muitos unitários, integração com o banco real (por exemplo, em contêiner), testes de **migração** e poucos testes de ponta a ponta nos fluxos críticos, como agendar uma perícia.
- **Expandir e contrair:** 1) adicionar a coluna nova sem remover a antiga; 2) a nova versão grava nas duas e lê da nova; 3) migrar os dados; 4) só depois que a versão anterior não for mais necessária, remover a coluna antiga. Em cada passo, a versão anterior continua funcionando.
- **Implantação gradual:** canário (parte do tráfego) ou azul-verde (troca de ambiente com retorno imediato); **chaves de funcionalidade** separam implantar de liberar.
- **Observabilidade:** métricas (taxa de erros, latência), logs estruturados e rastreamento; **alertas** que avisam a equipe antes do cidadão.
- **Análise pós-incidente sem culpa:** linha do tempo, causas sistêmicas, ações com responsável e prazo.

### Erros que tiram ponto

- Concluir que a solução é "proibir implantações na sexta-feira" ou "punir o desenvolvedor": o problema é o processo.
- Dizer que bastaria "fazer backup antes": restaurar o banco reverteria a mudança, mas perderia os agendamentos feitos no intervalo e não resolveria a falta de compatibilidade.
- Propor só "mais testes", sem dizer quais.

## 3. Resposta

O incidente no sistema de agendamento de perícias não resultou de um erro isolado, mas de um processo de entrega frágil, que permitiu a falha, impediu a reversão e atrasou sua detecção.

Várias falhas de processo contribuíram para o incidente. O pacote foi gerado na máquina de um desenvolvedor, de forma manual e não reprodutível, sem passar por um pipeline que executasse testes e registrasse o que foi implantado. O ambiente de homologação, com versão de banco diferente da de produção, não permitia validar a mudança em condições equivalentes. O script renomeou uma coluna, alteração destrutiva que rompeu a compatibilidade com a versão anterior, e não havia plano de reversão testado. A implantação, por fim, ocorreu em horário de menor disponibilidade da equipe e sem monitoramento.

A estratégia de testes deveria seguir a pirâmide de testes: muitos testes unitários, rápidos, para as regras de negócio; testes de integração executados contra a mesma versão de banco usada em produção, por exemplo em contêineres descartáveis; testes das próprias migrações, aplicadas sobre uma cópia da estrutura de produção; e poucos testes de ponta a ponta, concentrados nos fluxos críticos, como o agendamento de uma perícia. Esses testes devem rodar automaticamente no pipeline de integração contínua, que deve impedir a implantação quando algum falhar. O ambiente de homologação, por sua vez, deve reproduzir a produção, com dados mascarados ou sintéticos.

Para permitir a reversão segura, o artefato deve ser gerado uma única vez no pipeline, versionado e promovido entre os ambientes, e as migrações de banco devem ser versionadas e aplicadas automaticamente. A renomeação da coluna deveria seguir o padrão expandir e contrair: primeiro, cria-se a coluna nova, mantendo a antiga; a nova versão passa a gravar nas duas e a ler da nova; os dados são migrados; e a coluna antiga só é removida quando a versão anterior não for mais necessária. Assim, em cada etapa, as duas versões funcionam com o mesmo banco, e a reversão consiste apenas em voltar o artefato. A implantação deveria ser gradual, por canário, com pequena parcela do tráfego, ou por azul-verde, com retorno imediato ao ambiente anterior, e chaves de funcionalidade permitiriam desligar a novidade sem nova implantação.

Quanto à observabilidade, o sistema deveria coletar métricas, como a taxa de erros e o tempo de resposta, registrar logs estruturados e usar rastreamento das requisições. Alertas baseados nesses sintomas e ligados a objetivos de nível de serviço avisariam a equipe em minutos, e não pelas redes sociais. Recuperado o sistema, a equipe deve conduzir análise pós-incidente sem atribuição de culpa, com a linha do tempo, as causas sistêmicas e as ações de melhoria, cada uma com responsável e prazo, e acompanhar sua implementação.

Portanto, pipeline automatizado, testes adequados, mudanças compatíveis com a reversão e observabilidade permitem entregar com frequência sem expor os cidadãos a interrupções prolongadas.

## 4. Padrão de correção

| Aspecto | Pontos | Para nota máxima |
| --- | --- | --- |
| Apresentação e estrutura textual | 7,00 | Texto dissertativo, sem tópicos, com introdução, um bloco por aspecto e conclusão |
| 1. Falhas de processo | 14,00 | Build manual; ausência de pipeline; homologação diferente; mudança destrutiva; ausência de plano de reversão |
| 2. Testes | 15,00 | Pirâmide; integração com o mesmo banco; testes de migração; ponta a ponta nos fluxos críticos; pipeline que bloqueia |
| 3. Implantação e banco | 18,00 | Artefato único promovido; migrações versionadas; expandir e contrair descrito em etapas; canário ou azul-verde; chaves de funcionalidade |
| 4. Observabilidade e incidente | 16,00 | Métricas, logs e rastreamento; alertas ligados a SLO; análise pós-incidente sem culpa com ações e prazos |

Nota da questão: NQ2 = NC − 14 × NE ÷ TL.
