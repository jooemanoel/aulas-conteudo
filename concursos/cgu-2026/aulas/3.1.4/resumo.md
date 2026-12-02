# 3.1.4 Interfaces e experiência do usuário

## 1. Usabilidade, prototipagem e desenho responsivo

- **Nielsen, cinco componentes**: **aprendizado, eficiência, memorização, erros e satisfação**. Conflitam: sistema interno privilegia **eficiência**; serviço anual ao cidadão, **aprendizado e memorização**.
- **Lei de Fitts**: tempo cresce com a **distância** e cai com o **tamanho** do alvo. **Lei de Hick**: decisão cresce com o **número de opções** (agrupar e priorizar). **Carga cognitiva**: memória de trabalho limitada. **Affordance**: o visual sugere o uso.
- **Wireframe** (esqueleto) → **mockup** (visual estático) → **protótipo navegável**. **Descartável** × **evolutivo**; risco: levar o descartável à produção.
- **Responsivo**: **grade fluida, imagens flexíveis e consultas de mídia**. Pontos de quebra **pelo conteúdo**, não por aparelho. **Adaptativo** = layouts fixos predefinidos.
- **Mobile first** ↔ **aprimoramento progressivo**; o oposto é a **degradação graciosa**.
- **Meta viewport** (sem ela, o celular reduz a página); **unidades relativas** (rem, %) respeitam a fonte do usuário; **flexbox = uma dimensão**, **grid = duas**. Toque: alvos maiores e **sem hover**.

## 2. Acessibilidade e barreiras digitais

- **LBI (Lei 13.146/2015)**: **modelo social** (impedimento **em interação com barreiras**). Seis barreiras: urbanísticas, arquitetônicas, transportes, **comunicações e informação**, **atitudinais** e **tecnológicas**. **Deixar acessibilidade para depois é barreira atitudinal.** **Tecnologia assistiva**: leitores de tela, ampliadores.
- **Art. 63**: acessibilidade obrigatória em sítios de **empresas com sede ou representação no país** e de **governo**, com **símbolo em destaque**.
- **Decreto 5.296/2004, art. 47**; **eMAG 3.1**: **45 recomendações em 6 seções** (avaliador **ASES**). **ABNT NBR 17225 (2025)**.
- **WCAG 2.2 (out/2023)**: compatível com as anteriores, salvo o **4.1.1 (análise sintática), removido**. Novos:
  - **alvo mínimo 24×24 px** (AA);
  - **foco não encoberto** (AA);
  - **alternativa a arrastar** (AA);
  - **autenticação sem teste cognitivo** (AA; permitir colar senha);
  - **ajuda consistente** e **entrada redundante** (A).
- Antigos:
  - **texto alternativo** (decorativa: **alt vazio**);
  - **cor não pode ser o único meio**;
  - **tudo pelo teclado**;
  - **contraste 4,5:1** (grande 3:1; AAA **7:1**);
  - texto a **200%**;
  - **refluxo em 320 px** sem rolagem horizontal;
  - **foco visível**;
  - **tempo ajustável**;
  - legendas.
  - **Níveis cumulativos.**
- **Elemento nativo** (button, não div). **ARIA**: não usar se há nativo; **só muda o anúncio, não o comportamento**. Em SPA, **aria-live** e foco na nova rota.
- **Ferramentas automáticas detectam só parte.** **Overlays não garantem conformidade**; **VLibras é complementar**.
- Barreira também é **conexão lenta, aparelho antigo, baixa escolaridade**.

## 3. Componentes e reaproveitamento

- Ganhos: **consistência, produtividade e qualidade concentrada**; o defeito também **se espalha**.
- **Sistema de design**: princípios, padrões, componentes **e regras de uso**. **Tokens**: decisões visuais como variáveis. **Padrão Digital de Governo (gov.br)**.
- **Design atômico (Brad Frost)**: **átomos → moléculas → organismos → modelos → páginas**.
- Princípios: **responsabilidade única** (**apresentação** × **contêiner**); **contrato explícito** (props e eventos); **composição** em vez de dezenas de opções. **Abstração prematura**: esperar o **terceiro caso**.
- **Versionamento semântico**: **maior** (quebra), **menor** (função compatível), **correção**.

## 4. Validação com usuários e prevenção de erros

- **Qualitativo**: **pensar em voz alta**, sem induzir. **Quantitativo**: sucesso, tempo, erros e questionários. **SUS**: 10 afirmações, **0 a 100 (não é porcentagem)**, média **~68**.
- **Teste A/B**: qual é melhor, **não por quê**; exige volume. **Classificação de cartões** (aberta/fechada); **teste de árvore** (sem visual). Moderados × não moderados.
- Gravações são **dados pessoais** (LGPD, **finalidade**).
- **Norman**: **deslize** (intenção certa, ação errada) × **engano** (intenção errada). **Aviso não corrige engano.**
- Prevenção, do mais forte ao mais fraco: **restrições** (**função forçadora / poka-yoke**), **padrões sensatos**, **aceitar formatos variados** (CPF com ou sem pontos), validação **ao sair do campo**, **desfazer > confirmar**.
- Mensagem: **o que houve e como corrigir**, junto ao campo, sem culpar nem usar códigos.
- **WCAG**: identificação do erro e **rótulos** (A); **sugestão** e **prevenção** em transações jurídicas ou financeiras (AA). **Placeholder não substitui rótulo.**
- **Lei 13.460, art. 5º**: **linguagem simples**, sem siglas e jargões.
- **Validação no navegador é experiência, não segurança**: validar **no servidor**.

## 5. JavaScript e Vue

- Eventos: **captura → alvo → borbulhamento** (padrão). **Delegação** pelo borbulhamento. **preventDefault** cancela a ação padrão; **stopPropagation** interrompe a propagação.
- **fetch só rejeita em falha de rede**: 404 e 500 **resolvem**; verificar **response.ok** (200–299). **Axios rejeita**. Tratar **carregando, sucesso, vazio e erro**. **AbortController** evita resposta atrasada.
- **CORS** é aplicado **pelo navegador**: **não protege a API** contra scripts. Requisição não simples → **preflight OPTIONS**. **Nada no navegador é secreto**; localStorage é legível por scripts; cookie **HttpOnly** não.
- **Vue 3** (o **2 acabou em 31/12/2023**): **progressivo**; arquivo **.vue** (template, script, style **scoped**). **API de composição com script setup** recomendada; **opções não foi descontinuada**.
- **Reatividade por Proxy** (o Vue 2 não detectava novas propriedades nem índice).
  - **ref**: qualquer valor, **.value** no script, desembrulho no template;
  - **reactive**: só objetos; **desestruturar ou substituir perde a reatividade** (**toRefs**);
  - **computed**: **cache**, **pura**;
  - **watch** (fontes explícitas, **preguiçoso**, novo e antigo) × **watchEffect** (imediato, rastreia sozinho);
  - atualização **assíncrona e agrupada** (**nextTick**).
- Diretivas:
  - **{{ }} escapa HTML**; **v-html** abre **XSS**;
  - **v-bind (:)**, **v-on (@)** com modificadores, **v-model**;
  - **v-if destrói** (muda pouco) × **v-show alterna o estilo** (muda muito);
  - **v-for com key estável** (**índice como chave** embaralha estado);
  - **não usar v-if com v-for**: no Vue 3, **v-if tem precedência**; filtrar em computed.
- **Props descem, eventos sobem**; **o filho não altera prop**. Padrão de objeto **por função**. **v-model** = **modelValue + update:modelValue** (**defineModel** desde 3.4). **Slots**. **provide/inject**. Estado global: **Pinia** (substituiu Vuex). **Composables** (use...) substituem **mixins**.
- **onMounted** (elemento existe) e **onUnmounted** (limpar temporizadores e requisições).
