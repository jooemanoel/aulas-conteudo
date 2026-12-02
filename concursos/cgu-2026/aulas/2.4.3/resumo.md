# 2.4.3 Inferências e erros de raciocínio

## 1. Associação e causalidade

- **Correlação de Pearson** (−1 a +1) mede só a relação **linear**: **correlação zero não é ausência de relação** (pode haver curva), e **poucos atípicos** podem gerar correlação alta. **Olhe o gráfico de dispersão.**
- **Cinco explicações** para uma associação:
  - **acaso** (amostras pequenas, muitos cruzamentos);
  - **causalidade reversa** (órgãos com mais risco recebem mais auditorias);
  - **variável de confusão** (renda e escolaridade explicam conselhos ativos e boa saúde);
  - **seleção**;
  - **causalidade**.
- **Post hoc, ergo propter hoc**: "depois, logo por causa" (programa de integridade seguido de queda de denúncias).
- **Critérios de Bradford Hill (1965)**: força, **consistência**, especificidade, **temporalidade**, **gradiente (dose-resposta)**, plausibilidade, coerência, evidência experimental e analogia. **Só a temporalidade é indispensável**, mas **não basta** (é o próprio post hoc).
- **Achado (TCU)**: **critério, condição, causa e efeito**. A **causa** explica a diferença e **baseia as recomendações** (sem ela, corrige-se só o sintoma). Exige evidência robusta: **diagrama de causa e efeito**, **cinco porquês**, validação com gestores. A causa pode estar **fora do auditado** (recomendar a outro órgão). É **inferência causal** sujeita às mesmas armadilhas.

## 2. Seleção, representatividade, explicações alternativas e incerteza

- **NBC TA 530 (CFC, 2009)**: **amostragem** = procedimentos em **menos de 100%** dos itens, com **mesma chance de seleção**, para concluir sobre a **população**. **Unidade de amostragem**: documento, lançamento ou **unidade monetária**.
- **Estatística** = **seleção aleatória + teoria das probabilidades** (mede o risco de amostragem); sem as duas, é **não estatística**.
- **Métodos**: **aleatória**, **sistemática** (cuidado com padrões), **unidade monetária**, **ao acaso** (**inadequada para a estatística**) e **bloco** (**raramente** válida); **estratificação** reduz a variação.
- **NBC TA 500**: **exame seletivo de itens específicos (maiores, suspeitos) não é amostragem** e **não se projeta** para a população. "Metade dos 20 maiores" ≠ "metade dos contratos".
- **Representatividade depende do método, não do tamanho**: amostra grande enviesada **segue enviesada**.
- Vieses: **autosseleção**, **não resposta**, **cobertura** (cadastro incompleto), **sobrevivência** (só as empresas que não fecharam), **conveniência** (municípios perto da capital).
- **Regressão à média**: extremos tendem a ficar **menos extremos** sem intervenção. Política aplicada aos piores "melhora" de qualquer jeito (100 escolas piores: comparar com **escolas semelhantes sem o programa** ou **sortear**).
- **Risco de amostragem** (a conclusão seria outra com 100%) × **risco não resultante da amostragem** (procedimento errado, má interpretação). **Aumentar a amostra só reduz o primeiro.**
- **Intervalo de confiança de 95%**: **o método** gera intervalos que contêm o valor verdadeiro em 95 de 100 aplicações. **Não significa** que 95% dos casos estão nele.
- Margem de erro: **para reduzir à metade, multiplica-se a amostra por 4** (raiz quadrada); **quase independe do tamanho da população** (mil pessoas servem para uma cidade ou para o país); **mede só o erro aleatório, não os vieses**.
- **Significância estatística ≠ relevância prática** (amostras enormes tornam diferenças minúsculas significativas).

## 3. Generalizações indevidas, falácia ecológica e viés de confirmação

- **Generalizações indevidas**:
  - amostra não representativa;
  - **evidência anedótica** (caso marcante vira a imagem do programa);
  - **apressada** (três municípios ≠ problema nacional);
  - **entre contextos** (**validade externa**);
  - **entre níveis**.
- **Falácia ecológica (Robinson, 1950)**: concluir sobre **indivíduos** a partir de **agregados** (pode ter até **sinal oposto**). Para falar de pessoas, use **dado sobre pessoas**; o erro inverso conclui sobre o grupo pelos indivíduos.
- **Paradoxo de Simpson**: associação em **cada subgrupo** que **se inverte no agregado** por **composição diferente** (a equipe A é melhor em simples e em complexos, mas recebeu mais complexos). **Desagregar pode mudar a conclusão.**
- **Viés de confirmação**: buscar, interpretar e lembrar o que confirma. Opera na **busca, interpretação e memória**; **não depende de má-fé**.
- **Contenção**: **hipóteses alternativas por escrito antes**; **critérios e método antes dos resultados**; **buscar a evidência refutadora**; registrar os casos que não confirmam; **revisão por terceiros**; **triangulação de pesquisadores**; **ouvir o auditado genuinamente** (TCU: não excluir fatos relevantes nem exagerar falhas).

## 4. Falsos positivos e falsos negativos

- **Matriz de confusão**: **falso positivo** (alarme falso; **erro tipo I**) e **falso negativo** (omissão; **erro tipo II**).
- Medidas:
  - **sensibilidade** = VP / todos os irregulares (**quanto do problema pega**);
  - **especificidade** = VN / todos os regulares (**quanto poupa quem está certo**);
  - **precisão (valor preditivo positivo)** = VP / todos os apontados (**chance de o alerta ser verdadeiro**).
- **Conflito de limite**: baixar o limite aumenta a sensibilidade **e** os falsos positivos. **Nenhum limite elimina os dois erros**; a escolha depende dos **custos**.
- **Falácia da taxa de base (baixa prevalência)**: 10 mil pagamentos, **1% indevidos**; sensibilidade 90% (90 pegos) e especificidade 95% (**495 falsos**): **585 alertas, precisão ≈ 15%**. **O filtro é bom; o problema é raro.** Em população de alto risco, a precisão sobe.
- **NBC TA 530**:
  - considerar controles **mais eficazes** do que são = **falso negativo**, afeta a **eficácia** (opinião inadequada);
  - considerar **menos eficazes** = **falso positivo**, afeta a **eficiência** (trabalho adicional).
  - **Anomalia** (desvio comprovadamente não representativo) é **extremamente rara** e exige **alto grau de certeza**. Chamar de **"caso isolado" sem demonstrar** produz falso negativo.
- **Alerta é indício, não achado** (óbito × homônimo, erro de cadastro, data errada, resíduo legítimo a herdeiros). Verificar cada caso ou uma **amostra para estimar a precisão**. **Ausência de alerta não atesta regularidade.**
- **LGPD, art. 20**: **revisão** de decisão **unicamente automatizada** (a exigência de **pessoa natural foi retirada** pela MP 869/2018, mantida pela Lei 13.853/2019 com veto); **§ 1º**: informar critérios; **§ 2º**: **ANPD pode auditar** aspectos discriminatórios.
- **Falsos positivos podem se concentrar em grupos** (cadastros mais inconsistentes): avaliar **erros por grupo**, não só a média.
- Exemplo de **2 mil alertas de óbito**: o gestor queria suspender todos. Amostra de 100: **60 indevidos, 25 homônimos ou erros, 15 legítimos**, ou seja, **precisão ≈ 60%**. Recomenda-se tratar como indícios, **priorizar por valor e risco**, melhorar o cruzamento e garantir **contestação**. Óbitos não registrados geram **falsos negativos** desconhecidos.
