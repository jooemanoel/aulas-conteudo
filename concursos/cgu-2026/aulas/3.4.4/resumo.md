# 3.4.4 Gestão de produtos e governança

## 1. Descoberta, entrega e ciclo de vida

- **Projeto** (começo, fim, escopo; equipe se desfaz) × **produto** (ciclo de vida, **equipe estável**, sucesso pelos **resultados**). **Serviço público digital é produto.**
- **Descoberta e entrega em paralelo.** **Cagan, quatro riscos**: **valor**, **usabilidade**, **viabilidade técnica** e **viabilidade para a organização** (base legal, orçamento, operação, dados).
- **Mapa de histórias (Patton)**: **a primeira fatia percorre tudo de ponta a ponta**. **MVP (Ries, 2011)**: completar **construir, medir, aprender** com o menor esforço; objetivo é o **aprendizado validado**, não lançar algo malfeito (pode ser **processo manual** por trás).
- Ciclo: concepção → lançamento → crescimento → **maturidade** → **descontinuação planejada** (aviso, convivência, dados conforme a **temporalidade**, integrações, credenciais, inventários).
- Exemplo: o aplicativo virou **API integrada à contabilidade municipal**; indicador = **pagamentos verificados antes da liquidação**, não instalações.

## 2. Scrum e Kanban

- **Guia do Scrum (nov/2020)**: arcabouço leve para problemas complexos; **empirismo e pensamento enxuto**. Pilares: **transparência, inspeção, adaptação**. Valores: **comprometimento, foco, abertura, respeito, coragem**.
- Time de **10 ou menos**, multifuncional, **autogerenciado** (2020 trocou autorganizado; **um só time**; **responsabilidades**, não papéis).
  - **Dono do produto**: **maximiza o valor**, gere o backlog e a **meta do produto**; **uma pessoa, não comitê**.
  - **Scrum Master**: **eficácia do time**; **não é gerente nem distribui tarefas**.
  - **Desenvolvedores**: backlog da sprint, **definição de pronto**, adaptação diária.
- Eventos com duração máxima:
  - **sprint** (**um mês ou menos**; sem mudanças que ameacem a meta);
  - **planejamento** (**por quê, o quê, como**; até **8 h**);
  - **diária** (**15 min**, dos desenvolvedores);
  - **revisão** (até **4 h**; **sessão de trabalho**, não apresentação);
  - **retrospectiva** (até **3 h**).
  - **Refinamento é atividade contínua, não evento.** **Só o dono do produto cancela a sprint.**
- Artefatos e compromissos: **backlog do produto → meta do produto**; **backlog da sprint → meta da sprint**; **incremento → definição de pronto**. Vários incrementos podem ser **liberados antes da revisão**.
- **Não prescritos**: pontos, velocidade, burndown, **três perguntas da diária** (removidas em 2020), **definição de preparado**.
- **Guia do Kanban (Vacanti e Coleman, mai/2025)**: otimizar o **fluxo de valor**. Práticas: **definir e visualizar**, **gerir ativamente**, **melhorar**.
  - Definição do fluxo: item, **início e fim**, estados, **controle do WIP**, **políticas explícitas**, **expectativa de nível de serviço** (85% em 8 dias).
  - **Quatro métricas**: **WIP, vazão, idade do item, tempo de ciclo**. **Little**: ciclo = **WIP / vazão**. **Limitar o WIP encurta o ciclo** (puxar, não empurrar).
- **Scrum**: sprints, responsabilidades, eventos. **Kanban**: **fluxo contínuo, sem iterações nem papéis**. Combinam-se (**Scrumban**). **Sustentação combina com fluxo.**
- Exemplo: 20 em andamento, 5 por semana → **4 semanas**; limite de 10 → **2 semanas**.

## 3. Priorização, aceitação e indicadores de resultado

- **Custo do atraso (Reinertsen)** ÷ duração. **WSJF (SAFe)**: (valor + criticidade do prazo + redução de risco) ÷ tamanho.
- **RICE**: **alcance × impacto × confiança ÷ esforço** (a **confiança** pune ideias sem evidência).
- **Kano**: **obrigatórias** (ausência frustra), **de desempenho**, **atrativas** (presença encanta), indiferentes. **O atrativo vira obrigatório.**
- No setor público: **prazos legais e judiciais não se negociam**; direitos e inclusão pesam. Erro clássico: **opinião de quem tem mais poder**.
- **Definição de pronto** concentra os **não funcionais** (acessibilidade AA, segurança, privacidade, desempenho, observabilidade). **Definição de preparado** não é do Scrum; como portão rígido, atrasa.
- **Produto** (a tela) × **resultado** (mudança no usuário) × **impacto**. **Produto se conta; resultado se mede no usuário.**
- **OKR (Grove, Doerr)**: objetivo qualitativo + **3 a 5 resultados-chave** com **linha de base e meta**, **não tarefas**. **HEART**: felicidade, engajamento, adoção, retenção, sucesso na tarefa. Evitar **métricas de vaidade**; usar **métricas de proteção**.

## 4. PDTIC, Plano de Transformação Digital e Plano de Dados Abertos

- **Decreto 12.198/2024, art. 6º**:
  - **Plano de Transformação Digital**: **serviços digitais**, **unificação de canais**, **governança de dados**, **segurança e privacidade**;
  - **PDTIC**: **inventário de necessidades priorizado**, **metas e ações** (demandante e executora), **pessoas**, **orçamento**, **riscos**;
  - **Plano de Dados Abertos** (Decreto 8.777).
- Aprovados pelo **Comitê de Governança Digital** (art. 5º). O PTD é **pactuado com a SE/MGI e a SGD**. **Infraestrutura Nacional de Dados** (SGD). Portaria do PPSI: contratações de TI **vinculadas ao PDTIC**.
- **PDA (Decreto 8.777, art. 5º, § 2º)**: inventário e catálogo, **priorização transparente**, **cronograma**, papéis, **engajamento**. Publicação assegurada pela **autoridade de monitoramento da LAI (art. 40)**. **Resolução CGINDA 3/2017**: vigência de **2 anos**. Pedidos de abertura seguem os **prazos da LAI** (art. 6º).
- Aplicação a produtos:
  - **rastreabilidade** (cada iniciativa ligada a uma meta; o que não está no plano passa pela governança **antes**);
  - PTD vira **requisitos** (ponta a ponta, **gov.br**, canal unificado, **não pedir o que o Estado tem**, avaliação);
  - PDA vira **backlog** (extração automática, dicionário, formato aberto, atualização, qualidade; **sistemas nascem com exportação prevista**);
  - integrações nos padrões da **INDA/IND**.

## 5. Riscos, responsabilidades e evidência de efetividade

- **ISO 31000:2018**: comunicação, contexto, **identificação, análise, avaliação**, **tratamento**, monitoramento, registro. Tratamento: **evitar, assumir para oportunidade, remover a fonte, mudar probabilidade, mudar consequências, compartilhar, reter**.
- **Registro de riscos vivo**; ações **no backlog**; **risco residual aceito pela autoridade competente**, não por omissão da equipe.
- **RACI**: **executa**, **responde e aprova (uma só pessoa)**, **consultado** (duas vias), **informado** (uma via). Órgão **controlador**, fornecedor **operador**.
- **Desenho adequado não prova operação.** Verificação, do mais fraco ao mais forte: **indagação → observação → inspeção → reexecução**, em **amostras ao longo do período**.
- **O produto gera a própria evidência**: esteira, **revisões de acesso com permissões retiradas**, testes de restauração e de alertas, prazos de correção, logs. Evidência do sistema **vale mais que captura de tela**.
- Exemplo: revisões trimestrais **sem nenhuma retirada em dois anos**; a **reexecução** acha 12 acessos indevidos. **Existe e é executado, mas não é efetivo.** Solução: alimentar com as **movimentações de pessoal** e revogar automaticamente.
