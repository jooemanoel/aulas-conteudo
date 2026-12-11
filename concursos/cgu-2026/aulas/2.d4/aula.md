# Discursiva 4 · Modelo de IA para selecionar o que auditar

Treino da questão de conhecimentos complementares: até 30 linhas, 30 pontos. A questão junta evidências e dados com o uso responsável de inteligência artificial, a partir de uma situação comum no controle, que é usar um modelo para escolher onde concentrar a fiscalização.

## 1. Enunciado

> Uma coordenação de auditoria treinou um modelo de aprendizado de máquina para classificar 12 mil transferências a municípios segundo o risco de irregularidade. O modelo aprendeu com os resultados de auditorias dos últimos dez anos, que se concentraram em municípios de grande porte. Entre as variáveis, estão a população do município, o partido do prefeito e o número de servidores comissionados. Na validação, acertou 92% dos casos. A coordenação pretende auditar as 200 transferências de maior risco e incluir no relatório a frase: "Municípios governados pelo partido X causam mais irregularidades, conforme demonstrado pelo modelo".

Considerando a situação hipotética apresentada, redija um texto dissertativo acerca do uso de modelos de inteligência artificial na seleção de objetos de auditoria. Em seu texto, aborde os seguintes aspectos:

1. as limitações dos dados e da métrica utilizados;
2. o erro de raciocínio presente na frase que se pretende incluir no relatório;
3. os cuidados de governança e de proteção de dados necessários ao uso do modelo.

*Até 30 linhas. Valor: 30 pontos.*

## 2. Plano de resolução

### Leitura do comando

São três aspectos, e cada um esconde um conceito central:

- no primeiro, o **viés de seleção** (o modelo só conhece o que foi auditado) e a acurácia enganosa em classes desbalanceadas;
- no segundo, a confusão entre **correlação e causalidade**;
- no terceiro, **supervisão humana, explicabilidade, documentação e proteção de dados**.

A variável "partido do prefeito" é a armadilha mais visível. Ela serve aos três aspectos: é sinal de viés, sustenta a frase causal e cria risco de discriminação e de uso político do controle.

### Esqueleto

| Bloco | Linhas | Conteúdo |
| --- | --- | --- |
| Introdução | 2 | IA como apoio à seleção baseada em risco, não como substituta do julgamento |
| Aspecto 1 | 10 | Viés de seleção nos rótulos; acurácia em base desbalanceada; precisão e revocação; variáveis inadequadas |
| Aspecto 2 | 7 | Correlação não é causalidade; variáveis de confusão; o modelo prevê, não explica |
| Aspecto 3 | 9 | Supervisão humana; explicabilidade; documentação e validação; minimização e finalidade (LGPD); auditar também uma amostra aleatória |
| Conclusão | 2 | Ferramenta útil, desde que validada e sob decisão humana |

### O que não pode faltar

- **Viés de seleção:** os rótulos vêm de auditorias passadas, concentradas em municípios grandes. O modelo aprende onde se procurou, não onde há irregularidade.
- **Acurácia de 92%** pode ser enganosa quando a classe de interesse é rara: um modelo que diz "sem irregularidade" para todos pode ter acurácia alta. Interessam a **precisão** (dos apontados, quantos são de fato irregulares) e a **revocação** (das irregulares, quantas o modelo encontra).
- **Correlação não é causalidade:** a associação com o partido pode refletir variáveis de confusão, como o porte ou a região, ou o próprio padrão de seleção das auditorias.
- **Governança:** decisão final humana e fundamentada, explicação dos fatores que pesam no escore, documentação do modelo, monitoramento de desempenho e de vieses, e retirada de variáveis sem relação legítima com o risco.
- **Proteção de dados (LGPD):** finalidade, necessidade (minimização) e segurança no tratamento de dados pessoais de gestores e servidores.

### Erros que tiram ponto

- Elogiar os 92% sem discutir a métrica.
- Dizer apenas que "a IA pode ter vieses", sem apontar qual viés há no caso.
- Propor abandonar o modelo: a banca espera o uso responsável, não a proibição.

## 3. Resposta

Modelos de inteligência artificial podem apoiar a seleção de objetos de auditoria baseada em risco, desde que sejam tratados como instrumento de apoio ao julgamento profissional, e não como seu substituto.

O modelo descrito tem limitações relevantes. Seus dados de treinamento vêm de auditorias concentradas em municípios de grande porte, o que configura viés de seleção: o modelo aprende onde se procurou irregularidade, e não necessariamente onde ela ocorre, tendendo a reproduzir as escolhas passadas. Além disso, a acurácia de 92% pode ser enganosa, pois, se as irregularidades forem raras, um modelo que classifique quase tudo como regular também terá acurácia elevada. Seria necessário avaliar a precisão e a revocação. Por fim, variáveis como o partido do prefeito não têm relação legítima com o risco e podem introduzir discriminação.

A frase que se pretende incluir no relatório confunde correlação com causalidade. O modelo identifica associações estatísticas, mas não demonstra que o partido cause irregularidades. A associação pode decorrer de variáveis de confusão, como o porte e a região dos municípios, ou do próprio padrão de seleção das auditorias anteriores. Afirmação dessa natureza comprometeria a objetividade e a imparcialidade do trabalho.

O uso do modelo exige governança. A decisão sobre o que auditar deve permanecer com os auditores, que precisam compreender os fatores que elevam o escore de cada transferência. O modelo deve ser documentado, validado e monitorado quanto ao desempenho e aos vieses, e convém auditar também uma amostra aleatória, o que permite medir os erros e gerar dados menos enviesados. Quanto à LGPD, o tratamento de dados pessoais de gestores e servidores deve observar a finalidade, a necessidade e a segurança.

Desse modo, o modelo pode tornar a seleção mais eficiente, desde que seus limites sejam conhecidos e a decisão final seja humana e fundamentada.

## 4. Padrão de correção

| Aspecto | Pontos | Para nota máxima |
| --- | --- | --- |
| Apresentação e estrutura textual | 3,00 | Texto dissertativo, sem tópicos, com introdução e conclusão |
| 1. Dados e métrica | 10,00 | Viés de seleção explicado com o caso; acurácia em base desbalanceada; precisão e revocação; variável inadequada |
| 2. Erro de raciocínio | 7,00 | Correlação e causalidade; variáveis de confusão; risco à objetividade |
| 3. Governança e dados | 10,00 | Supervisão humana; explicabilidade; documentação e monitoramento; amostra aleatória ou outra forma de validação; princípios da LGPD |

Nota da questão: NQ1 = NC − 6 × NE ÷ TL.
