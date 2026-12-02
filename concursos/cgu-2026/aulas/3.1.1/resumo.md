# 3.1.1 Problemas e requisitos

## 1. Necessidades de usuários

- **Necessidade** (o problema) ≠ **pedido** ≠ **solução** ≠ **requisito** (o que o sistema deve cumprir). Erro clássico: **registrar a solução pedida** ("botão para ligar") em vez da necessidade ("saber a situação da manifestação").
- **Partes interessadas**: usuário final, demandante, patrocinador, gestor do serviço, áreas de apoio e **afetados indiretos**. No serviço público, **o usuário não escolhe outro fornecedor**: considerar todos os perfis.
- **Engenharia de requisitos**: **elicitação, análise e negociação, especificação, validação e gerenciamento**, que se **repetem ao longo do projeto**.
- **Técnicas**: entrevista, questionário, **observação** (capta o **conhecimento tácito**), oficina, brainstorming, **prototipagem** (requisitos vagos), documentos e **dados de uso** (o quê, não o porquê). **Combinar técnicas.**
- Dificuldades: **escopo, entendimento, volatilidade** (mudança se **gerencia**, não se proíbe) e **conflito** (resolve-se por **negociação**, não pelo desenvolvedor).

## 2. Requisitos funcionais e não funcionais

- **Funcional**: **o que faz**. **Não funcional**: **com que qualidade** ou sob que condições.
- **Não funcionais (Sommerville)**: **de produto** (desempenho, confiabilidade, usabilidade, segurança), **organizacionais** (linguagem obrigatória, processo) e **externos** (**LGPD**, interoperabilidade, ética).
- **ISO 25010 (2011)**: **adequação funcional, eficiência de desempenho, compatibilidade, usabilidade, confiabilidade, segurança, manutenibilidade e portabilidade**.
- Classificação: disponibilidade 99,5% → produto; **"em Java" → organizacional**; LGPD → externo; **trilha de auditoria → funcional** (motivação de segurança, mas é comportamento).
- Não funcional **não é menos importante** nem opcional, afeta **a arquitetura**, **gera funcionais** ("seguro" → autenticação, perfis) e **conflita** com outros.
- Bom requisito: correto, não ambíguo, completo, consistente, **verificável**, rastreável, viável, necessário. "Rápido" e "fácil" **não são verificáveis**: **não funcional precisa de métrica**.
- **Requisito diz o quê; projeto diz como** ("tabela com índice no CPF" é projeto).
- **Verificação**: **construímos corretamente?** **Validação**: **construímos o produto certo?**
- **MoSCoW**: deve, deveria, poderia, não terá agora.

## 3. Restrições e critérios de aceitação

- **Restrição**: imposta, **reduz o espaço de soluções** (legais, técnicas, orçamentárias, prazo, organizacionais, contexto de uso).
- **Requisito** (o que fazer) × **restrição** (limite) × **premissa** (assumida como verdadeira) × **risco** (evento incerto). **Toda premissa gera um risco.**
- **História de usuário**: **como** (papel), **quero** (função), **para** (benefício). **Três cês**: cartão, conversa, confirmação. **INVEST**: independente, negociável, valiosa, estimável, pequena, testável. **Épico** se fatia. **Não é especificação completa.**
- **Critérios de aceitação**: objetivos, **binários**, **escritos antes**, descrevem resultado, cobrem **exceções e limites**, podem ser **não funcionais**, base dos **testes de aceitação**.
- **BDD**: **dado** (contexto), **quando** (**ação**), **então** (**resultado**).
- **Critério de aceitação** (uma história) × **definição de pronto** (**todos os itens**, padrão de qualidade). **Definição de preparado**: item claro para entrar. Concluído = **os dois**.

## 4. Desenho centrado nas pessoas

- **ISO 9241-210**, seis princípios: entendimento de **usuários, tarefas e ambientes**; **envolvimento ao longo de todo o projeto**; avaliação centrada no usuário; **iterativo**; **toda a experiência**; equipe **multidisciplinar**.
- Atividades em ciclo: **contexto de uso → requisitos → soluções → avaliação**. Pegadinha: usuário **só no início e no fim** está **errado**.
- **Usabilidade (ISO 9241-11)**: **eficácia, eficiência e satisfação** em **contexto específico** (não é absoluta).
- **Acessibilidade**: **WCAG** (perceptível, operável, compreensível, robusto; níveis **A, AA, AAA**) e **eMAG**. **Beneficia a todos.**
- **Design thinking**: empatia, definição, ideação, prototipação, teste. **Duplo diamante**: **descobrir (diverge), definir (converge)** = problema certo; **desenvolver (diverge), entregar (converge)** = solução certa. **Não linear.**
- **Teste de usabilidade = com usuários**; **avaliação heurística = com especialistas** (**10 heurísticas de Nielsen**). **Cerca de 5 usuários por rodada.**
- Serviço público: **universal**, **linguagem simples**, **canais alternativos**, **pedir a informação uma vez só**. Envolver usuários **não é fazer tudo o que pedem**.

## 5. Problema público, processo e solução digital

- **A solução digital é meio**: **problema → causas → processo → solução → resultado**.
- **Sintoma ≠ causa**. **Árvore de problemas** (raízes = causas, copa = efeitos). **Nem todo problema pede software.**
- **AS IS** × **TO BE**. **Primeiro simplificar, depois automatizar.**
- **BPMN**: **evento** (círculo), **atividade** (retângulo arredondado), **gateway** (losango: **exclusivo** um, **paralelo** todos, **inclusivo** um ou mais), **fluxo de sequência** (contínuo, mesmo participante), **fluxo de mensagem** (**tracejado, entre participantes**), **piscinas e raias**. O processo **revela requisitos** (regras, papéis → perfis, trocas → integrações).
- **Digitização** (suporte) → **digitalização** (processo digital) → **transformação digital** (repensar o serviço). **Trocar papel por tela não é transformação.**
- **Insumo → produto (output) → resultado (outcome) → impacto**. **Entregar o sistema é produto, não resultado.** Exige **linha de base e meta**.
- **Riscos**: **solucionismo**, **automatizar a ineficiência**, **exclusão**, **rigidez**, **decisão automatizada sem revisão**, **duplicação** e **dependência de fornecedor**.
- **Requisito sem objetivo é candidato a corte; problema sem requisito é lacuna.**
