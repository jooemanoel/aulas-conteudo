# 3.1.5 Manutenção e evolução

## 1. Débito técnico, documentação, modularidade e acoplamento

- **ISO/IEC/IEEE 14764**, quatro tipos de manutenção:
  - **corretiva** (defeitos);
  - **adaptativa** (mudança no **ambiente**, inclusive **lei nova**);
  - **perfectiva** (melhorias);
  - **preventiva** (falhas latentes).
  - **Lei nova é adaptativa, não corretiva.** A maior parte do esforço é **adaptativa e perfectiva** (Lientz e Swanson).
- **Lehman**: **mudança contínua** (ou perde utilidade) e **complexidade crescente** (salvo esforço ativo).
- **Débito técnico (Cunningham, 1992)**: **principal** (corrigir) + **juros** (esforço extra a cada mudança). Pode ser **racional** se consciente e com plano; **código que não muda quase não cobra juros**.
- **Quadrante de Fowler**: **deliberado/inadvertido × prudente/imprudente**; o **inadvertido prudente é inevitável** (aprendizado).
- Débito de **arquitetura, testes, documentação e dependências**. Gerir: **visível no backlog**, medido, com **capacidade reservada**; **regra do escoteiro**. **Débito ≠ defeito.**
- **Documentação suficiente**: **readme**, **C4** (contexto, contêineres, componentes, código), **ADR** (contexto, decisão, consequências; **não se edita: um novo substitui**), **runbook**, comentários que explicam **o porquê**. **Documentação como código.**
- **Acoplamento, do pior ao melhor**: **conteúdo → comum (global) → externo → controle (flag) → carimbo (estrutura inteira) → dados** (o desejável).
- **Coesão, da pior à melhor**: **coincidental → lógica → temporal → procedural → comunicacional → sequencial → funcional**.
- **Aferente** (quem depende dele) × **eferente** (de quem ele depende). **Instabilidade = Ce / (Ca + Ce)**: perto de 0, **estável** (difícil de mudar); perto de 1, **instável**. Dependências apontam para a **estabilidade**; **sem ciclos**.
- **Complexidade ciclomática (McCabe)**: **decisões + 1** = mínimo de casos de teste dos caminhos básicos.
- **Módulos do Java 9**: pacote **não exportado é inacessível** mesmo com classes públicas.

## 2. Sustentação e modernização de legados

- **Legado**: essencial, mas **difícil e arriscado de mudar**. **Feathers: código legado é código sem testes.** Legado **não é sinônimo de antigo nem de ruim** (guarda regras de negócio). **Fator ônibus = 1** é risco.
- **Sustentação** inclui acompanhar o **fim do suporte** (sem correções de segurança).
- **Sete erres**:
  - **reter**;
  - **aposentar**;
  - **rehospedar** (**lift and shift**, sem mudar código);
  - **realocar**;
  - **replataformar** (ajustes pontuais, como banco gerenciado);
  - **recomprar** (SaaS);
  - **refatorar/rearquitetar** (maior ganho e risco).
- **Reescrita big bang**: subestima regras escondidas e concentra o risco num dia.
- **Incremental**:
  - **estrangulador** (roteador na frente; migra **funcionalidade por funcionalidade**, **reversível**);
  - **camada anticorrupção** (Evans; **traduz** e protege o modelo novo);
  - **ramificação por abstração** (no **tronco**, sem ramo longo).
- **Testes de caracterização**: registram o comportamento **atual, como é**. **Execução paralela** compara resultados. **Migração de dados** é a parte mais arriscada: **conciliação** e ensaios.
- Exemplo: migrar primeiro a **consulta pública** (só leitura) e por último o **cálculo de prazos**.

## 3. Interoperabilidade e compatibilidade

- **Interoperabilidade**: trocar **e usar** a informação. Na **ISO 25010**, é subcaracterística da **compatibilidade** (com a **coexistência**).
- Níveis:
  - **técnico** (protocolos);
  - **sintático** (formato, JSON/XML);
  - **semântico** (**significado**: "situação" pode ser outra coisa);
  - **organizacional** (acordos);
  - **jurídico** (quadro europeu).
  - **JSON pelo mesmo protocolo não garante interoperabilidade semântica.**
- **Lei 14.534/2023**: **CPF como número único** do cidadão. **e-PING** (desde 2005): padrões **adotados, recomendados, em transição, em estudo**. **Lei 14.129/2021**: interoperabilidade como princípio.
- **Decreto 10.046/2019**: **Cadastro Base do Cidadão**, Comitê Central; compartilhamento **amplo** (públicos), **restrito** (sigilosos para políticas) e **específico** (órgãos determinados). **STF (2022)**: condicionado à **LGPD** (finalidade específica). **Integrar amplia o risco.**
- **Retrocompatibilidade** (nova versão atende clientes antigos) × **compatibilidade para frente**. **Postel**: conservador ao enviar, **tolerante ao receber** (**leitor tolerante**).
- **Compatíveis**: campo opcional novo, operação nova. **Incompatíveis**: remover, renomear, mudar tipo, **tornar obrigatório**, restringir valores, **mudar o significado sem mudar o nome** (a mais traiçoeira).
- **Descontinuação**: anunciar, **período de convivência**, monitorar e desligar.

## 4. Mudanças, falhas e continuidade dos serviços

- **Lei 13.460, art. 4º**: regularidade, **continuidade**, efetividade, segurança, **atualidade**, generalidade, transparência e cortesia. **Lei 8.987, art. 6º**: interrupção **em emergência ou com aviso prévio**, por razões técnicas ou de segurança, **não é descontinuidade**. **Atualidade × continuidade.**
- **Análise de impacto** depende de **baixo acoplamento e rastreabilidade**. **Testes de regressão automatizados** permitem entregas pequenas.
- **ITIL 4 (habilitação de mudanças)**: **padrão** (pré-autorizada), **normal** (autorização proporcional ao risco), **emergencial** (acelerada, **não ausente**).
- **Incidente** (interrupção) × **problema** (**causa**). **Contorno** restaura sem eliminar a causa.
- **Implantar (deploy) ≠ liberar.** **Feature flags** separam os dois; esquecidas viram débito.
- **Azul e verde** (troca de roteamento), **canário** (pequena parcela primeiro), **gradual/rolante** (instância a instância). Limitam o **raio de impacto**, mas **apagar coluna não se desfaz** trocando o código.
- **DORA**: **frequência de implantação** e **tempo de espera** (velocidade); **taxa de falha de mudanças** e **tempo de recuperação** (estabilidade). **Velocidade e estabilidade não se opõem.**
- **LGPD, art. 48**: comunicar incidente relevante à **ANPD e ao titular**; regulamento de 2024: **3 dias úteis**.
- **Análise pós-incidente sem culpa.**
