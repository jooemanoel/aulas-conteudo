# Discursiva 4 · Auditoria de contrato de fábrica de software

Treino da situação-problema de conhecimentos específicos: até 60 linhas, 70 pontos. Aqui o candidato faz o papel do auditor de TI diante de um contrato de desenvolvimento de software, do planejamento ao plano de saída.

## 1. Enunciado

> Um ministério fictício mantém contrato de desenvolvimento e manutenção de sistemas no valor anual de R$ 18 milhões, que vence em seis meses. A auditoria verificou o seguinte:
>
> a) o estudo técnico preliminar reproduz a proposta comercial de uma única empresa e não compara alternativas;
>
> b) os serviços são pagos em unidades de serviço técnico (UST), apuradas pelas horas que os profissionais da contratada registram numa ferramenta da própria contratada;
>
> c) o contrato não prevê níveis de serviço nem instrumento de medição de resultado;
>
> d) um único servidor fiscaliza o contrato e atesta as faturas com base na planilha enviada pela contratada;
>
> e) o código-fonte fica em repositório privado da contratada, e o contrato não trata de direitos sobre o software nem de transição ao fim da vigência.

Considerando a situação hipotética apresentada, redija um texto dissertativo sobre os riscos e as melhorias na contratação e na gestão do contrato. Em seu texto, aborde os seguintes aspectos:

1. as falhas no planejamento da contratação;
2. o modelo de remuneração e a ausência de níveis de serviço;
3. as fragilidades da fiscalização e do recebimento dos serviços;
4. os riscos relacionados à propriedade do software e à dependência do fornecedor, com as medidas para mitigá-los.

*Até 60 linhas. Valor: 70 pontos.*

## 2. Plano de resolução

### Leitura do comando

Cada item da lista da situação corresponde a um aspecto, em ordem. Para cada um, o texto precisa dizer **o risco** (o que pode dar errado para a administração) e **a medida** (o que deve ser feito). O contrato vence em seis meses: o aspecto 4 deve tratar disso como urgência, porque é a chance de corrigir as falhas na próxima contratação.

Base normativa: Lei nº 14.133/2021 e a Instrução Normativa SGD/ME nº 94/2022, que rege as contratações de soluções de TIC pelos órgãos do SISP.

### Esqueleto

| Bloco | Linhas | Conteúdo |
| --- | --- | --- |
| Introdução | 3 | Valor relevante, contrato próximo do fim, falhas em todas as fases |
| Aspecto 1 | 13 | Equipe de planejamento; ETP com alternativas (desenvolvimento próprio, software público, solução de outro órgão, mercado); custo total de propriedade; pesquisa de preços com várias fontes; análise de riscos |
| Aspecto 2 | 13 | Pagamento por esforço declarado; risco de pagar pelo tempo, e não pelo resultado; catálogo de serviços com entregáveis; níveis de serviço e IMR com ajustes no pagamento |
| Aspecto 3 | 14 | Fiscal único e atesto pela planilha da contratada; papéis do gestor e dos fiscais técnico, requisitante e administrativo; verificação independente; recebimento provisório e definitivo |
| Aspecto 4 | 14 | Lei nº 14.133/2021, art. 93; código no repositório do órgão; documentação; transferência de conhecimento; plano de transição; risco de descontinuidade |
| Conclusão | 3 | A próxima contratação é a oportunidade de corrigir |

### O que não pode faltar

- **Estudo técnico preliminar:** demonstra a necessidade, levanta **alternativas** e escolhe a mais vantajosa com base no **custo total de propriedade**. Copiar a proposta de uma empresa direciona a contratação.
- **Remuneração por resultado:** as normas de contratação de TIC orientam vincular o pagamento a entregas verificáveis. A remuneração por esforço (horas) é excepcional e precisa de justificativa. A UST só é aceitável com **catálogo de serviços**, em que cada serviço tem entregável definido e valor fixado previamente.
- **Níveis de serviço e IMR:** prazo, qualidade e disponibilidade medidos por indicadores, com **ajuste do pagamento** (glosa) quando não atingidos. A glosa não se confunde com sanção.
- **Papéis na gestão do contrato:** **gestor do contrato** e fiscais **técnico**, **requisitante** e **administrativo**. Segregação de funções.
- **Lei nº 14.133/2021, art. 93:** nos contratos que contemplem o desenvolvimento de programas de computador, o autor **cede os direitos patrimoniais** à administração, incluindo o código-fonte e a documentação.

### Erros que tiram ponto

- Recomendar a prorrogação do contrato como solução para a dependência: adia o problema.
- Tratar a UST como ilegal em si: o problema é a apuração por horas declaradas, sem catálogo e sem verificação.
- Citar só a lei sem explicar o risco concreto (pagamento sem entrega, perda do sistema ao fim do contrato).

## 3. Resposta

O contrato examinado envolve valor elevado, sustenta sistemas do ministério e vence em seis meses. As constatações revelam falhas em todas as fases da contratação, do planejamento à gestão, com risco de pagamento por serviços não entregues e de descontinuidade dos sistemas.

No planejamento, o estudo técnico preliminar deveria demonstrar a necessidade da contratação, levantar as alternativas de solução e escolher a mais vantajosa. Ao reproduzir a proposta de uma única empresa, o estudo deixou de comparar opções como o desenvolvimento pela equipe do próprio órgão, o uso de software público ou de solução já adotada por outro órgão e as diferentes formas de contratação no mercado. Também deveria considerar o custo total de propriedade, e não apenas o preço, e basear a estimativa em pesquisa de preços com diversas fontes. Esse vício compromete a competitividade e pode direcionar a contratação.

O modelo de remuneração transfere o risco para a administração. Quando as unidades de serviço técnico são apuradas pelas horas que a própria contratada registra, paga-se pelo esforço declarado, e não pelo resultado, de modo que a ineficiência aumenta o faturamento. As normas de contratação de TIC orientam vincular o pagamento a entregas verificáveis, e a unidade de serviço técnico só se justifica com catálogo de serviços em que cada serviço tenha entregável definido e valor previamente fixado. A ausência de níveis de serviço agrava o problema: sem indicadores de prazo e de qualidade e sem instrumento de medição de resultado, não há como reduzir o pagamento quando a entrega é atrasada ou defeituosa.

A fiscalização também é frágil. Um único servidor concentra funções que deveriam ser segregadas entre o gestor do contrato e os fiscais técnico, requisitante e administrativo, o que reduz a capacidade de verificação e eleva o risco de erro e de conluio. Além disso, o atesto baseado na planilha da contratada não constitui verificação independente. O recebimento provisório deveria ocorrer após a conferência técnica das entregas, e o definitivo, após a verificação da qualidade e da conformidade com o que foi demandado, com evidências próprias do órgão, como o código no repositório institucional, os testes e as ordens de serviço.

Por fim, o ministério corre o risco de perder o controle de seus sistemas. A Lei nº 14.133/2021 determina que, nos contratos que contemplem o desenvolvimento de programas de computador, o autor ceda os direitos patrimoniais à administração, o que inclui o código-fonte e a documentação. No caso, o código está em repositório da contratada e o contrato não trata do tema, o que cria dependência tecnológica e pode inviabilizar a troca de fornecedor. Como o contrato vence em seis meses, o órgão deve exigir imediatamente a migração do código e da documentação para repositório próprio, elaborar plano de transição com repasse de conhecimento e incluir, na nova contratação, cláusulas de cessão de direitos, de portabilidade e de transição ao término da vigência.

Assim, a nova contratação deve partir de planejamento consistente, pagar por resultados mensuráveis, contar com fiscalização segregada e assegurar ao órgão a propriedade de seus sistemas.

## 4. Padrão de correção

| Aspecto | Pontos | Para nota máxima |
| --- | --- | --- |
| Apresentação e estrutura textual | 7,00 | Texto dissertativo, sem tópicos, com introdução, um bloco por aspecto e conclusão |
| 1. Planejamento | 15,00 | Função do ETP; alternativas citadas; custo total de propriedade; pesquisa de preços; risco de direcionamento |
| 2. Remuneração e níveis de serviço | 16,00 | Pagamento por esforço e seu risco; resultado e catálogo; níveis de serviço e IMR com ajuste de pagamento |
| 3. Fiscalização | 16,00 | Papéis e segregação; atesto sem verificação independente; recebimento provisório e definitivo com evidências próprias |
| 4. Propriedade e dependência | 16,00 | Art. 93 da Lei nº 14.133/2021; risco de dependência; repositório próprio, documentação, transição e cláusulas na nova contratação |

Nota da questão: NQ2 = NC − 14 × NE ÷ TL.
