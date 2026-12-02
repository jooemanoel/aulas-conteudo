# 3.4.3 Entrega e operação

## 1. Versionamento, integração e entrega contínuas

- **Git** é **distribuído**. **Commit** (retrato com hash), **ramo** (ponteiro), **merge** (preserva o histórico) × **rebase** (linear, **reescreve**: não usar em ramo compartilhado), **etiqueta**. Commits e etiquetas **assinados**.
- Ramificação:
  - **baseado no tronco**: integrar **ao menos diariamente**; incompleto escondido por **chave** ou abstração;
  - **Git flow (Driessen, 2010)**: principal + desenvolvimento + ramos de funcionalidade, versão e correção; o autor recomendou, em 2020, **fluxos mais simples** para entrega contínua;
  - **GitHub Flow**: principal **sempre implantável**, ramos curtos com revisão.
- **Ramo principal protegido**: só por pedido de integração, **aprovação além do autor**, verificações, **sem push forçado**.
- **Integração contínua (Fowler)** é **prática, não ferramenta**: ramo único, construção que se testa, **integrar diariamente**, **build quebrado corrigido já**, etapa principal de **~10 min**. Servidor de CI com ramos de semanas **não é CI**.
- **Entrega contínua (Humble e Farley, 2010)**: sempre liberável; produção **por decisão**, com um comando. **Implantação contínua**: vai **automaticamente**.
- Exemplo: tronco + chave; produção quando o dono do produto decide = **entrega contínua**.

## 2. DevSecOps e cadeia de dependências

- **DevSecOps**: segurança **de todos e automatizada** na esteira, não portão no fim. PPSI **16.1**. **NIST SP 800-218 (SSDF)**: **preparar a organização, proteger o software, produzir software protegido, responder a vulnerabilidades**.
- Na esteira: **segredos e SAST** a cada commit; **SCA, SBOM e licenças** na construção; **varredura de imagem e de IaC**; **DAST** em homologação. Exceção **registrada com responsável e prazo**.
- **OWASP Top 10 CI/CD (2022)**: **controle de fluxo insuficiente**, **execução envenenada da esteira** (bifurcações externas **sem segredos**), higiene de credenciais, integridade dos artefatos, cadeia, serviços de terceiros.
- **tj-actions/changed-files (mar/2025)**: etiquetas movidas imprimiam segredos. Lição: **fixar ações pelo hash do commit**, menor permissão, **revogar segredos expostos**.
- **SolarWinds (2020)**: código malicioso no **sistema de construção**; **assinatura legítima não prova construção limpa**. **XZ Utils (2024)**: porta dos fundos **só no pacote distribuído**. Construir do código verificado e **conferir pacote × repositório**.
- **SLSA**: **nível 1** (proveniência existe), **2** (**assinada**, plataforma hospedada), **3** (**plataforma endurecida**, isolada). **v1.1 (abr/2025)**; **v1.2 (nov/2025)** acrescentou a **trilha do código-fonte**.

## 3. Construção, teste e implantação automatizados

- **Maven**: validate → compile → **test (Surefire)** → package → integration-test → **verify (Failsafe)** → **install** (repositório local) → **deploy** (**publica no repositório remoto**, não instala em servidor).
- **Construção reproduzível**: idêntica bit a bit (versões fixas, **carimbo de tempo fixo**).
- **Construir uma vez e promover** o mesmo artefato (mesmo **hash**); só a configuração muda. Versões liberadas **imutáveis**; **snapshot** só no desenvolvimento.
- **IaC**: **declarativa** (Terraform, manifestos) × imperativa. **Idempotência**, **plano revisado antes de aplicar**, **arquivo de estado** (pode ter segredos; **trava**). Mudança manual = **deriva**. **OpenTofu** surgiu da mudança de licença do Terraform (2023).
- **GitOps**: desejado **declarativo, versionado, puxado e reconciliado** (**Argo CD, Flux**). Reverter = **desfazer o commit**; credenciais **não saem do cluster**.
- Exemplo: **faixa de versões** trouxe biblioteca nova só em produção → **fixar versões e promover a mesma imagem**.

## 4. Configuração e segregação de ambientes

- **ISO 27002 8.9** (gestão de configuração); PPSI **4.1** (revisão anual; **guias CIS**).
- Três tipos: **de ambiente**, **de comportamento** (chaves) e **segredos**; **nenhum dentro do artefato**.
- **Falhar cedo**: **@ConfigurationProperties validadas na partida**. **Spring Cloud Config**. **Servidor floco de neve** se recria pelo código.
- **Paridade (doze fatores)**: lacunas de **tempo, pessoas e ferramentas** (mesmo banco).
- **Segregação**: isolamento, **credenciais por ambiente**, rede (inferiores **não alcançam** o banco de produção), dados mascarados, **sem escrita de desenvolvedores em produção** (emergencial com registro), identidades de esteira por ambiente.
- **O autor não aprova a própria mudança**, regra imposta pela esteira.
- Exemplo: endereço do banco de homologação em produção → **a rede e a credencial barraram**; a atualização gradual **parou** e as antigas seguiram atendendo.

## 5. Mudanças, reversão e observabilidade

- **IN GSI 3/2021, art. 29**:
  - **emergencial** (não prevista, alto impacto: incidente grave, **norma de aplicação imediata**);
  - **rotineira** (equipe já domina; periodicidade habitual);
  - **proativa** (eficiência, **obsolescência prevista**, novas tecnologias).
- Documentos: **descrição** (demandante, tipo, objetivos, benefícios) e **avaliação e aprovação** (alternativas, **risco**, **impacto do adiamento**; **alta administração aprova ou indefere**). Gestor de segurança coordena; **agente responsável** (servidor efetivo) assegura o **registro de auditoria**. PPSI **0.15**; ISO 27002 **8.32**.
- **DORA**: **aprovações externas pesadas pioram a entrega sem reduzir falhas**; revisão por pares e automação **são controles**.
- **~70% das interrupções vêm de mudanças** (SRE). **Configuração é mudança.**
- **Reverter** × **avançar**: **mitigar primeiro, corrigir depois**. Irreversíveis (apagar, notificar, publicar) pedem cuidado redobrado.
- **Versão como atributo** em métricas, rastros e logs; marcas de implantação. Alertas por **taxa de consumo do orçamento de erros** (rápida → plantão; lenta → chamado).
- **DORA 2024**: 5ª métrica, **taxa de retrabalho**. **DORA 2025**: desenvolvimento **assistido por IA** e **perfis de equipe** no lugar de baixo, médio, alto, elite.

## 6. Continuidade durante entregas e incidentes

- **Implantação sem interrupção**: **zero indisponíveis + um excedente**; **readiness** e **desligamento gracioso**; **compatibilidade entre versões** (APIs aditivas, mensagens, **expandir e contrair**, sessões fora, cache); **PodDisruptionBudget**; **tarefas agendadas com trava**.
- **Calendário de mudanças**: **congelar** em períodos críticos (folha, último dia de declaração); evitar fim de expediente.
- No incidente: **restaurar primeiro**; **congelar mudanças sem relação**. A causa vira **problema** (ITIL).
- **Papéis (modelo do Google)**: **comandante** (coordena, **não executa**), **operações** (**único que altera os sistemas**), **comunicação** (página de situação), **planejamento** (linha do tempo, turnos). Declarar **cedo**; canal único; passagem explícita.
- Exemplo: falha com mais de 50 bens após mudança **fora do calendário** no balanceador → restaurada pelo repositório como **emergencial registrada**; configuração do balanceador passa pela esteira.
